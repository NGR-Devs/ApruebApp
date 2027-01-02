import {
  APP_VERSION,
  DEFAULT_SCHEMA_VERSION,
  DIRECT_APK_URL,
  GITHUB_REPO,
  GITHUB_RELEASES_URL,
  KOFI_URL,
} from '../core/config.js';
import { LEGAL_SOURCES } from '../data/studyGuides.js';
import { getFontScale, getTheme } from './theme.js';
import { escapeHtml } from './utils.js';

function formatMb(bytes) {
  if (typeof bytes !== 'number' || bytes <= 0) return '';
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

function getInstalledAppVersion(isAndroid) {
  if (isAndroid && typeof window.ApruebAppAndroid.getAppVersionName === 'function') {
    try {
      const nativeVersion = window.ApruebAppAndroid.getAppVersionName();
      if (typeof nativeVersion === 'string' && nativeVersion.trim()) {
        return nativeVersion.trim();
      }
    } catch {
      // Fallback to bundled APP_VERSION
    }
  }
  return APP_VERSION;
}

function renderApkUpdateBox(upd, updState, canNativeSelfUpdate) {
  if (!upd?.available) return '';

  const version = escapeHtml(upd.version);
  const apkUrl = escapeHtml(upd.apkUrl);

  if (!canNativeSelfUpdate) {
    return `<div class="callout ok flex-between">
      <div>
        <strong>Nueva APK disponible: v${version}</strong>
        <div class="xs muted">Actualiza la app para instalar las últimas mejoras y señales.</div>
      </div>
      <a class="btn btn-sm btn-primary" href="${apkUrl}" target="_blank" rel="noopener noreferrer">Descargar APK v${version}</a>
    </div>`;
  }

  const stage = updState?.stage || 'idle';
  const sizeLabel = formatMb(upd.bytes);
  const integrityNote = upd.sha256 ? 'SHA-256 verificado' : 'verificación de firma';
  const metaLabel = [sizeLabel, integrityNote].filter(Boolean).join(' · ');

  if (stage === 'starting' || stage === 'downloading' || stage === 'verifying') {
    const rawProgress = typeof updState?.progress === 'number' ? updState.progress : 0;
    const isIndeterminate = stage === 'starting' || rawProgress < 0;
    const barWidth = isIndeterminate ? 40 : Math.min(100, Math.max(0, rawProgress));
    const statusText =
      updState?.message ||
      (stage === 'verifying'
        ? 'Verificando integridad y firma de la APK…'
        : 'Descargando actualización…');

    return `<div class="callout apk-update-panel">
      <div class="flex-between" style="gap:8px;flex-wrap:wrap;">
        <strong>Actualizando a ApruebApp v${version}</strong>
        <button type="button" class="btn btn-sm" data-action="cancel-apk-update" ${stage === 'verifying' ? 'disabled' : ''}>Cancelar</button>
      </div>
      <div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" ${isIndeterminate ? '' : `aria-valuenow="${barWidth}"`}>
        <div id="apk-update-progress-fill" class="progress-fill ${isIndeterminate ? 'indeterminate' : ''}" style="width:${barWidth}%;"></div>
      </div>
      <div id="apk-update-status" class="xs muted">${escapeHtml(statusText)}</div>
    </div>`;
  }

  if (stage === 'permission_required' || stage === 'permission_denied') {
    const statusText =
      updState?.message ||
      'Activa «Permitir desde esta fuente» en los ajustes de Android para completar la instalación.';
    return `<div class="callout warn apk-update-panel">
      <strong>Permiso necesario para instalar v${version}</strong>
      <div class="xs">${escapeHtml(statusText)}</div>
      <div class="flex-row" style="flex-wrap:wrap;">
        <button type="button" class="btn btn-sm btn-primary" data-action="install-apk-update">Reintentar instalación</button>
      </div>
    </div>`;
  }

  if (stage === 'installing') {
    const statusText =
      updState?.message || `Abriendo el instalador de Android para ApruebApp v${version}…`;
    return `<div class="callout ok apk-update-panel">
      <strong>Instalador de Android listo (v${version})</strong>
      <div class="xs muted">${escapeHtml(statusText)}</div>
      <div class="flex-row" style="flex-wrap:wrap;">
        <button type="button" class="btn btn-sm btn-primary" data-action="install-apk-update">Abrir instalador de nuevo</button>
      </div>
    </div>`;
  }

  if (stage === 'signature_mismatch') {
    const statusText =
      updState?.message ||
      'La APK remota tiene una firma distinta a la instalada. Exporta tu progreso JSON, desinstala esta versión e instala la nueva una sola vez.';
    return `<div class="callout warn apk-update-panel">
      <strong>Firma incompatible con la versión instalada</strong>
      <div class="xs">${escapeHtml(statusText)}</div>
      <div class="flex-row" style="flex-wrap:wrap;">
        <button type="button" class="btn btn-sm btn-primary" data-action="export">Exportar respaldo JSON</button>
        <a class="btn btn-sm" href="${apkUrl}" target="_blank" rel="noopener noreferrer">Descarga manual</a>
      </div>
    </div>`;
  }

  if (stage === 'error' || stage === 'cancelled') {
    const statusText =
      updState?.message ||
      (stage === 'cancelled'
        ? 'Descarga cancelada.'
        : 'No se pudo completar la descarga de la actualización.');
    return `<div class="callout warn apk-update-panel">
      <strong>${stage === 'cancelled' ? 'Actualización cancelada' : 'Error al actualizar a v' + version}</strong>
      <div class="xs">${escapeHtml(statusText)}</div>
      <div class="flex-row" style="flex-wrap:wrap;">
        <button type="button" class="btn btn-sm btn-primary" data-action="install-apk-update">Reintentar descarga</button>
        <a class="btn btn-sm" href="${apkUrl}" target="_blank" rel="noopener noreferrer">Descarga manual</a>
      </div>
    </div>`;
  }

  return `<div class="callout ok apk-update-panel">
    <div class="flex-between" style="gap:12px;flex-wrap:wrap;">
      <div>
        <strong>Nueva APK disponible: v${version}</strong>
        <div class="xs muted">Se descarga e instala dentro de la propia app (${escapeHtml(metaLabel)}).</div>
      </div>
      <button type="button" class="btn btn-sm btn-primary" data-action="install-apk-update">Descargar e instalar v${version}</button>
    </div>
  </div>`;
}

export function renderSettingsView(state, actions) {
  const theme = getTheme();
  const fontScale = getFontScale();
  const manifest = state.manifest || {};
  const isAndroid = Boolean(window.ApruebAppAndroid);
  const canNativeSelfUpdate = Boolean(
    isAndroid &&
      typeof window.ApruebAppAndroid.canSelfUpdate === 'function' &&
      window.ApruebAppAndroid.canSelfUpdate()
  );
  const installedAppVersion = getInstalledAppVersion(isAndroid);

  const container = document.createElement('div');
  container.className = 'stack-lg';

  container.innerHTML = `
    <div class="stack-sm">
      <h1>Ajustes y datos</h1>
      <p class="small muted">ApruebApp funciona offline-first: tu progreso nunca sale de tu dispositivo.</p>
    </div>

    <section class="card stack-sm">
      <h2>Apariencia y accesibilidad</h2>
      <div class="setting-row">
        <div>
          <strong>Tema visual</strong>
          <div class="xs muted">El modo Noche reduce la luz azul; Negro (OLED) usa fondo negro puro (#000) con acentos de color.</div>
        </div>
        <div class="seg-group" role="radiogroup" aria-label="Elegir tema visual">
          ${[
            ['light', 'Claro'],
            ['dark', 'Oscuro'],
            ['night', 'Noche'],
            ['oled', 'Negro (OLED)'],
          ]
            .map(
              ([id, label]) =>
                `<button type="button" class="seg-btn ${theme === id ? 'active' : ''}" role="radio" aria-checked="${theme === id}" data-set-theme="${id}">${label}</button>`
            )
            .join('')}
        </div>
      </div>

      <div class="setting-row">
        <div>
          <strong>Tamaño de texto</strong>
          <div class="xs muted">Aumenta la legibilidad de enunciados y explicaciones.</div>
        </div>
        <div class="seg-group" role="radiogroup" aria-label="Tamaño de texto">
          <button type="button" class="seg-btn ${fontScale === 'normal' ? 'active' : ''}" data-font="normal">Normal</button>
          <button type="button" class="seg-btn ${fontScale === 'large' ? 'active' : ''}" data-font="large">Grande</button>
        </div>
      </div>
    </section>

    <section class="card stack-sm">
      <h2>Actualizaciones (GitHub Releases)</h2>
      <div class="setting-row">
        <div>
          <strong>Versión del banco local: v${escapeHtml(manifest.schema_version || DEFAULT_SCHEMA_VERSION)}</strong>
          <div class="xs muted">
            ${escapeHtml(String(manifest.total_questions || 311))} preguntas · ${escapeHtml(String((state.signs || []).length))} señales RD 465/2025 · App v${escapeHtml(installedAppVersion)} · ${GITHUB_REPO}
          </div>
          ${state.syncStatusText ? `<div class="xs" style="margin-top:6px;color:var(--accent);font-weight:600;">${escapeHtml(state.syncStatusText)}</div>` : ''}
        </div>
        <button type="button" class="btn btn-primary" data-action="sync" ${state.syncing ? 'disabled' : ''}>
          ${state.syncing ? 'Comprobando…' : 'Buscar actualizaciones'}
        </button>
      </div>
      ${renderApkUpdateBox(state.availableAppUpdate, state.apkUpdateState, canNativeSelfUpdate)}
      <div class="xs muted">
        Las actualizaciones validan integridad SHA-256 antes de guardarse y no borran tu historial ni tus rachas.
      </div>
    </section>

    <section class="card stack-sm">
      <h2>Respaldo y plataformas</h2>
      <div class="setting-row">
        <div>
          <strong>Exportar / Importar progreso</strong>
          <div class="xs muted">Mueve tu progreso entre Web y Android mediante un archivo JSON local.</div>
        </div>
        <div class="flex-row">
          <button type="button" class="btn btn-sm" data-action="export">Exportar JSON</button>
          <label class="btn btn-sm" style="cursor:pointer;">
            Importar JSON
            <input type="file" accept="application/json,.json" data-action="import-file" hidden />
          </label>
        </div>
      </div>

      ${
        !isAndroid
          ? `<div class="setting-row">
              <div>
                <strong>Instalar app (PWA o Android APK)</strong>
                <div class="xs muted">Accede offline desde la pantalla de inicio o descarga la APK directamente desde GitHub Releases.</div>
              </div>
              <div class="flex-row">
                ${state.installPromptEvent ? `<button type="button" class="btn btn-sm btn-primary" data-action="install-pwa">Instalar PWA</button>` : ''}
                <a class="btn btn-sm btn-primary" href="${DIRECT_APK_URL}" target="_blank" rel="noopener noreferrer">Descargar APK</a>
                <a class="btn btn-sm" href="${GITHUB_RELEASES_URL}" target="_blank" rel="noopener noreferrer">Releases</a>
              </div>
            </div>`
          : `<div class="setting-row">
              <div>
                <strong>Aplicación Android</strong>
                <div class="xs muted">${canNativeSelfUpdate ? 'Actualizaciones integradas dentro de la app con descarga nativa e instalador directo.' : 'Estás usando la versión APK nativa offline-first.'}</div>
              </div>
              <div class="flex-row">
                <span class="count-tag ok">v${escapeHtml(installedAppVersion)}</span>
                <button type="button" class="btn btn-sm" data-action="sync" ${state.syncing ? 'disabled' : ''}>
                  ${state.syncing ? 'Comprobando…' : 'Buscar actualización'}
                </button>
                <a class="btn btn-sm" href="${GITHUB_RELEASES_URL}" target="_blank" rel="noopener noreferrer">Notas</a>
              </div>
            </div>`
      }

      <div class="setting-row">
        <div>
          <strong>Reiniciar progreso local</strong>
          <div class="xs muted">Borra estadísticas, repetición espaciada e historial de simulacros.</div>
        </div>
        <button type="button" class="btn btn-sm btn-danger" data-action="reset">Borrar progreso</button>
      </div>
    </section>

    <section class="card stack-sm">
      <h2>Apoya el desarrollo gratuito</h2>
      <div class="setting-row">
        <div>
          <strong>ApruebApp es 100% gratis, sin anuncios y de código abierto</strong>
          <div class="xs muted">Si te ayuda a aprobar, puedes invitar a un café en Ko-fi para seguir manteniendo el banco y las actualizaciones.</div>
        </div>
        <a class="btn btn-primary" href="${KOFI_URL}" target="_blank" rel="noopener noreferrer">☕ Apoyar en Ko-fi</a>
      </div>
    </section>

    <section class="card stack-sm">
      <h2>Aviso legal, privacidad (RGPD) y fuentes</h2>
      <p class="small muted">
        <strong>Proyecto independiente:</strong> ApruebApp no está afiliada, patrocinada ni vinculada oficialmente a la Dirección General de Tráfico (DGT) ni a ningún organismo público.
      </p>
      <p class="small muted">
        <strong>Banco propio:</strong> Las preguntas, explicaciones y trucos mnemotécnicos son redacción original basada en la legislación española y europea vigente. Las preguntas oficiales de examen no son de dominio público.
      </p>
      <p class="small muted">
        <strong>Privacidad y RGPD:</strong> No usamos cookies de seguimiento, analítica externa ni cuentas obligatorias. Todo el progreso se guarda exclusivamente en tu dispositivo (IndexedDB / almacenamiento local). La única conexión opcional se produce al pulsar «Buscar actualizaciones» contra GitHub Releases.
      </p>
      <p class="small muted">
        <strong>Licencia:</strong> Código publicado bajo licencia MIT.
      </p>
      <hr class="divider" />
      <div class="xs muted"><strong>Fuentes normativas:</strong></div>
      <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;">
        ${LEGAL_SOURCES.map(
          (s) => `<li class="xs"><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.name)}</a></li>`
        ).join('')}
      </ul>
    </section>
  `;

  container.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.addEventListener('click', () => actions.setTheme(btn.dataset.setTheme));
  });
  container.querySelectorAll('[data-font]').forEach((btn) => {
    btn.addEventListener('click', () => actions.setFontScale(btn.dataset.font));
  });
  container.querySelectorAll('[data-action="sync"]').forEach((btn) => {
    btn.addEventListener('click', actions.syncUpdates);
  });
  container.querySelectorAll('[data-action="export"]').forEach((btn) => {
    btn.addEventListener('click', actions.exportData);
  });
  container.querySelectorAll('[data-action="install-apk-update"]').forEach((btn) => {
    btn.addEventListener('click', actions.startApkUpdate);
  });
  container.querySelectorAll('[data-action="cancel-apk-update"]').forEach((btn) => {
    btn.addEventListener('click', actions.cancelApkUpdate);
  });
  container.querySelector('[data-action="import-file"]')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) actions.importData(file);
    e.target.value = '';
  });
  container.querySelector('[data-action="install-pwa"]')?.addEventListener('click', actions.installPwa);
  container.querySelector('[data-action="reset"]')?.addEventListener('click', actions.resetProgress);

  return container;
}
