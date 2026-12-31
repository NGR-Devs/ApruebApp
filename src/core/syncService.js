import {
  APP_VERSION,
  GITHUB_RELEASES_API,
  GITHUB_RELEASES_URL,
  LICENSE_ORDER,
} from './config.js';
import { sha256Hex } from './sha256.js';
import { compareVersions, getManifest, saveBank, saveManifest } from './storage.js';

/**
 * Checks GitHub Releases for a newer app APK release and/or manifest.json and
 * incrementally updates only the question banks whose SHA-256 changed,
 * validating integrity before writing and never touching user progress.
 */
export async function syncBanksFromGitHub({
  fetchFn = fetch,
  onProgress = null,
  currentAppVersion = APP_VERSION,
} = {}) {
  const notify = (msg) => {
    if (typeof onProgress === 'function') onProgress(msg);
  };

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      status: 'offline',
      message: 'Sin conexión a internet. Sigues trabajando con el banco guardado en tu dispositivo.',
      updated: [],
    };
  }

  notify('Consultando la última versión en GitHub Releases…');
  let releaseResp;
  try {
    releaseResp = await fetchFn(GITHUB_RELEASES_API, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-cache',
    });
  } catch {
    return {
      status: 'error',
      message: 'No se pudo conectar con GitHub. Comprueba tu conexión e inténtalo más tarde.',
      updated: [],
    };
  }

  if (releaseResp.status === 404) {
    return {
      status: 'no_release',
      message: 'Aún no hay una release publicada en GitHub. Ya dispones del banco integrado en la app.',
      updated: [],
    };
  }
  if (!releaseResp.ok) {
    return {
      status: 'error',
      message: `GitHub respondió con HTTP ${releaseResp.status}. Prueba de nuevo en unos minutos.`,
      updated: [],
    };
  }

  const release = await releaseResp.json();
  const assets = Array.isArray(release.assets) ? release.assets : [];
  const remoteAppVersion = String(release.tag_name || '').replace(/^v/i, '');
  const apkAsset =
    assets.find((a) => a.name === 'ApruebApp.apk') ||
    assets.find((a) => typeof a.name === 'string' && a.name.endsWith('.apk'));
  const hasAppUpdate =
    Boolean(remoteAppVersion) && compareVersions(remoteAppVersion, currentAppVersion) > 0;
  const appUpdate = hasAppUpdate
    ? {
        available: true,
        version: remoteAppVersion,
        tagName: release.tag_name,
        apkUrl: apkAsset?.browser_download_url || release.html_url || GITHUB_RELEASES_URL,
        releaseUrl: release.html_url || GITHUB_RELEASES_URL,
      }
    : { available: false, version: currentAppVersion };

  const manifestAsset = assets.find((a) => a.name === 'manifest.json');
  if (!manifestAsset?.browser_download_url) {
    if (appUpdate.available) {
      return {
        status: 'app_update_available',
        updated: [],
        appUpdate,
        message: `Nueva versión de ApruebApp disponible (v${appUpdate.version}). Descarga la APK para actualizar.`,
      };
    }
    return {
      status: 'no_manifest',
      message: `La release ${release.tag_name || ''} no incluye manifest.json de datos.`,
      updated: [],
      appUpdate,
    };
  }

  notify('Descargando manifest.json remoto…');
  const mResp = await fetchFn(manifestAsset.browser_download_url, { cache: 'no-cache' });
  if (!mResp.ok) {
    return {
      status: 'error',
      message: 'No se pudo descargar el manifest.json de la release.',
      updated: [],
      appUpdate,
    };
  }
  const remoteManifest = await mResp.json();
  const localManifest = (await getManifest()) || { schema_version: '0.0.0', assets: {} };

  const versionDiff = compareVersions(remoteManifest.schema_version, localManifest.schema_version);
  const changedKeys = LICENSE_ORDER.filter((lic) => {
    const r = remoteManifest.assets?.[lic];
    const l = localManifest.assets?.[lic];
    return r && r.sha256 && (!l || r.sha256 !== l.sha256);
  });

  if (versionDiff <= 0 && changedKeys.length === 0) {
    if (appUpdate.available) {
      return {
        status: 'app_update_available',
        schema_version: localManifest.schema_version,
        updated: [],
        appUpdate,
        message: `Nueva versión de ApruebApp disponible (v${appUpdate.version}). Descarga la APK para actualizar.`,
      };
    }
    return {
      status: 'up_to_date',
      schema_version: localManifest.schema_version,
      message: `Ya tienes el banco más reciente (v${localManifest.schema_version}).`,
      updated: [],
      appUpdate,
    };
  }

  const updated = [];
  const downloadedBanks = {};

  for (const lic of changedKeys) {
    const meta = remoteManifest.assets[lic];
    const fileAsset = assets.find((a) => a.name === meta.file);
    if (!fileAsset?.browser_download_url) {
      return {
        status: 'error',
        message: `Falta el archivo ${meta.file} en la release ${release.tag_name || ''}.`,
        updated: [],
        appUpdate,
      };
    }

    notify(`Descargando y verificando ${meta.file}…`);
    const fileResp = await fetchFn(fileAsset.browser_download_url, { cache: 'no-cache' });
    if (!fileResp.ok) {
      return {
        status: 'error',
        message: `Error al descargar ${meta.file} (HTTP ${fileResp.status}).`,
        updated: [],
        appUpdate,
      };
    }
    const rawText = await fileResp.text();
    const digest = await sha256Hex(rawText);
    if (digest !== meta.sha256) {
      return {
        status: 'checksum_error',
        message: `Integridad SHA-256 inválida en ${meta.file}. Actualización cancelada sin modificar tu banco.`,
        updated: [],
        appUpdate,
      };
    }

    const parsed = JSON.parse(rawText);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return {
        status: 'error',
        message: `El archivo ${meta.file} no contiene un array válido de preguntas.`,
        updated: [],
        appUpdate,
      };
    }

    await saveBank(lic, parsed, meta.sha256, remoteManifest.schema_version);
    downloadedBanks[lic] = parsed;
    updated.push(lic);
  }

  await saveManifest(remoteManifest);

  const bankMsg = updated.length
    ? `Banco actualizado a v${remoteManifest.schema_version} (${updated.join(', ')}) conservando tu progreso.`
    : `Versión de datos actualizada a v${remoteManifest.schema_version}.`;

  return {
    status: 'updated',
    schema_version: remoteManifest.schema_version,
    updated,
    downloadedBanks,
    appUpdate,
    message: appUpdate.available
      ? `${bankMsg} También hay una nueva APK (v${appUpdate.version}).`
      : bankMsg,
  };
}
