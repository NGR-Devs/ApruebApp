import {
  APP_VERSION,
  GITHUB_REPO,
  GITHUB_RELEASES_API,
  GITHUB_RELEASES_URL,
  LICENSE_ORDER,
} from './config.js';
import { sha256Hex } from './sha256.js';
import { compareVersions, getManifest, saveBank, saveManifest } from './storage.js';

const FETCH_TIMEOUT_MS = 15000;

/**
 * Wraps fetch with an AbortController timeout so slow/blocked redirects
 * on Android WebView never leave the UI stuck in "Descargando…".
 */
async function fetchWithTimeout(fetchFn, url, options = {}, timeoutMs = FETCH_TIMEOUT_MS) {
  if (typeof AbortController === 'undefined') {
    return fetchFn(url, options);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchFn(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fetches a release asset with fallback to raw.githubusercontent.com when
 * GitHub's 302 redirect to objects.githubusercontent.com fails (e.g. CORS in Android WebView).
 */
async function fetchAssetWithFallback(fetchFn, primaryUrl, fallbackUrl) {
  try {
    const resp = await fetchWithTimeout(fetchFn, primaryUrl, { cache: 'no-cache' });
    if (resp && resp.ok) return resp;
  } catch {
    // Fall through to raw GitHub fallback
  }
  if (fallbackUrl) {
    return fetchWithTimeout(fetchFn, fallbackUrl, { cache: 'no-cache' });
  }
  throw new Error('asset_fetch_failed');
}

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
    releaseResp = await fetchWithTimeout(fetchFn, GITHUB_RELEASES_API, {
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

  let release;
  try {
    release = await releaseResp.json();
  } catch {
    return {
      status: 'error',
      message: 'La respuesta de GitHub Releases no es válida. Inténtalo más tarde.',
      updated: [],
    };
  }

  const assets = Array.isArray(release.assets) ? release.assets : [];
  const tagName = String(release.tag_name || '');
  const remoteAppVersion = tagName.replace(/^v/i, '');
  const rawBaseUrl = tagName
    ? `https://raw.githubusercontent.com/${GITHUB_REPO}/${encodeURIComponent(tagName)}/public/data`
    : null;
  const apkAsset =
    assets.find((a) => a.name === 'ApruebApp.apk') ||
    assets.find((a) => typeof a.name === 'string' && a.name.endsWith('.apk'));
  const hasAppUpdate =
    Boolean(remoteAppVersion) && compareVersions(remoteAppVersion, currentAppVersion) > 0;
  const appUpdate = hasAppUpdate
    ? {
        available: true,
        version: remoteAppVersion,
        tagName,
        apkUrl: apkAsset?.browser_download_url || release.html_url || GITHUB_RELEASES_URL,
        releaseUrl: release.html_url || GITHUB_RELEASES_URL,
        ...(typeof apkAsset?.size === 'number' && apkAsset.size > 0
          ? { bytes: apkAsset.size }
          : {}),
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
      message: `La release ${tagName || ''} no incluye manifest.json de datos.`,
      updated: [],
      appUpdate,
    };
  }

  notify('Descargando manifest.json remoto…');
  let mResp;
  try {
    mResp = await fetchAssetWithFallback(
      fetchFn,
      manifestAsset.browser_download_url,
      rawBaseUrl ? `${rawBaseUrl}/manifest.json` : null
    );
  } catch {
    return {
      status: 'error',
      message: 'No se pudo descargar el manifest.json remoto (tiempo de espera agotado o bloqueo CORS en WebView).',
      updated: [],
      appUpdate,
    };
  }
  if (!mResp.ok) {
    return {
      status: 'error',
      message: `No se pudo descargar el manifest.json de la release (HTTP ${mResp.status}).`,
      updated: [],
      appUpdate,
    };
  }

  let remoteManifest;
  try {
    remoteManifest = await mResp.json();
  } catch {
    return {
      status: 'error',
      message: 'El archivo manifest.json remoto no es un JSON válido.',
      updated: [],
      appUpdate,
    };
  }

  if (appUpdate.available && remoteManifest?.apk && typeof remoteManifest.apk === 'object') {
    const apkMeta = remoteManifest.apk;
    const metaVersion =
      typeof apkMeta.version === 'string' ? apkMeta.version.replace(/^v/i, '').trim() : '';
    const versionMatches = !metaVersion || metaVersion === appUpdate.version;
    if (versionMatches) {
      if (typeof apkMeta.sha256 === 'string' && /^[a-f0-9]{64}$/i.test(apkMeta.sha256.trim())) {
        appUpdate.sha256 = apkMeta.sha256.trim().toLowerCase();
      }
      if (typeof apkMeta.bytes === 'number' && apkMeta.bytes > 0) {
        appUpdate.bytes = apkMeta.bytes;
      }
      if (typeof apkMeta.signed_release === 'boolean') {
        appUpdate.signedRelease = apkMeta.signed_release;
      }
    }
  }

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
        message: `Falta el archivo ${meta.file} en la release ${tagName || ''}.`,
        updated: [],
        appUpdate,
      };
    }

    notify(`Descargando y verificando ${meta.file}…`);
    let fileResp;
    try {
      fileResp = await fetchAssetWithFallback(
        fetchFn,
        fileAsset.browser_download_url,
        rawBaseUrl ? `${rawBaseUrl}/${encodeURIComponent(meta.file)}` : null
      );
    } catch {
      return {
        status: 'error',
        message: `No se pudo descargar ${meta.file}. Comprueba tu conexión e inténtalo de nuevo.`,
        updated: [],
        appUpdate,
      };
    }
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

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return {
        status: 'error',
        message: `El archivo ${meta.file} no contiene un JSON válido.`,
        updated: [],
        appUpdate,
      };
    }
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
