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

export function renderSettingsView(state, actions) {
  const theme = getTheme();
  const fontScale = getFontScale();
  const manifest = state.manifest || {};
  const isAndroid = Boolean(window.ApruebAppAndroid);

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
            ${escapeHtml(String(manifest.total_questions || 311))} preguntas · ${escapeHtml(String((state.signs || []).length))} señales RD 465/2025 · App v${APP_VERSION} · ${GITHUB_REPO}
          </div>
          ${state.syncStatusText ? `<div class="xs" style="margin-top:6px;color:var(--accent);font-weight:600;">${escapeHtml(state.syncStatusText)}</div>` : ''}
        </div>
        <button type="button" class="btn btn-primary" data-action="sync" ${state.syncing ? 'disabled' : ''}>
          ${state.syncing ? 'Comprobando…' : 'Buscar actualizaciones'}
        </button>
      </div>
      ${
        state.availableAppUpdate?.available
          ? `<div class="callout ok flex-between">
              <div>
                <strong>Nueva APK disponible: v${escapeHtml(state.availableAppUpdate.version)}</strong>
                <div class="xs muted">Actualiza la app para instalar las últimas mejoras y señales.</div>
              </div>
              <a class="btn btn-sm btn-primary" href="${escapeHtml(state.availableAppUpdate.apkUrl)}" target="_blank" rel="noopener noreferrer">Descargar APK v${escapeHtml(state.availableAppUpdate.version)}</a>
            </div>`
          : ''
      }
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
                <div class="xs muted">Estás usando la versión APK nativa offline-first.</div>
              </div>
              <div class="flex-row">
                <span class="count-tag ok">v${APP_VERSION}</span>
                <a class="btn btn-sm" href="${GITHUB_RELEASES_URL}" target="_blank" rel="noopener noreferrer">Releases</a>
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
  container.querySelector('[data-action="sync"]')?.addEventListener('click', actions.syncUpdates);
  container.querySelector('[data-action="export"]')?.addEventListener('click', actions.exportData);
  container.querySelector('[data-action="import-file"]')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) actions.importData(file);
    e.target.value = '';
  });
  container.querySelector('[data-action="install-pwa"]')?.addEventListener('click', actions.installPwa);
  container.querySelector('[data-action="reset"]')?.addEventListener('click', actions.resetProgress);

  return container;
}
