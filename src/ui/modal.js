import { enrichGlossaryTerms, findGlossaryEntry } from '../data/glossary.js';
import { ICONS, iconFor } from './icons.js';
import { escapeHtml } from './utils.js';

let activeCleanup = null;

export function hasOpenModal() {
  return Boolean(document.getElementById('apruebapp-modal'));
}

export function closeActiveModal() {
  const existing = document.getElementById('apruebapp-modal');
  if (existing) existing.remove();
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
}

function mountModal({ title, bodyHtml, footerHtml, role = 'dialog' }) {
  closeActiveModal();
  const prevFocus = document.activeElement;

  const backdrop = document.createElement('div');
  backdrop.id = 'apruebapp-modal';
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal-dialog" role="${role}" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-header">
        <h3 id="modal-title" class="modal-title">${title}</h3>
        <button type="button" class="icon-btn" data-modal-close aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
      ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
    </div>
  `;

  const onKey = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeActiveModal();
    }
  };
  document.addEventListener('keydown', onKey);

  activeCleanup = () => {
    document.removeEventListener('keydown', onKey);
    if (prevFocus && typeof prevFocus.focus === 'function') {
      try {
        prevFocus.focus();
      } catch {
        // ignore detached node
      }
    }
  };

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeActiveModal();
  });
  backdrop.querySelector('[data-modal-close]')?.addEventListener('click', closeActiveModal);

  document.body.appendChild(backdrop);
  return backdrop;
}

/**
 * Accessible in-app confirmation modal (replaces window.confirm which fails silently in some WebViews).
 * Resolves true if user confirms, false otherwise.
 */
export function showConfirmModal({
  title,
  message,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  danger = false,
}) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (val) => {
      if (settled) return;
      settled = true;
      closeActiveModal();
      resolve(val);
    };

    const backdrop = mountModal({
      title: escapeHtml(title),
      bodyHtml: `<p class="small muted">${escapeHtml(message)}</p>`,
      footerHtml: `
        <button type="button" class="btn" data-confirm-cancel>${escapeHtml(cancelText)}</button>
        <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-confirm-ok>${escapeHtml(confirmText)}</button>
      `,
      role: 'alertdialog',
    });

    const origCleanup = activeCleanup;
    activeCleanup = () => {
      if (origCleanup) origCleanup();
      if (!settled) {
        settled = true;
        resolve(false);
      }
    };

    backdrop.querySelector('[data-confirm-cancel]')?.addEventListener('click', () => finish(false));
    backdrop.querySelector('[data-confirm-ok]')?.addEventListener('click', () => finish(true));
    backdrop.querySelector('[data-confirm-cancel]')?.focus();
  });
}

/**
 * Shows an instant explanation modal for any glossary acronym/term.
 */
export function showTermModal(term) {
  const entry = findGlossaryEntry(term);
  if (!entry) return;

  mountModal({
    title: `<span class="flex-row" style="gap:8px;"><span class="mode-icon">${iconFor(entry.icon)}</span><span>${escapeHtml(entry.term)}</span></span>`,
    bodyHtml: `
      <div class="stack-sm">
        <div class="flex-between">
          <strong class="small">${escapeHtml(entry.fullName)}</strong>
          <span class="count-tag accent">${escapeHtml(entry.category)}</span>
        </div>
        <p class="small">${escapeHtml(entry.shortDef)}</p>
        ${
          entry.example
            ? `<div class="callout"><strong>Ejemplo:</strong> ${escapeHtml(entry.example)}</div>`
            : ''
        }
      </div>
    `,
    footerHtml: `<button type="button" class="btn btn-primary" data-modal-done>Entendido</button>`,
  });

  document.querySelector('[data-modal-done]')?.addEventListener('click', closeActiveModal);
}

/**
 * Shows full enlarged official SVG sign details.
 */
export function showSignModal(sign, categoryLabel) {
  mountModal({
    title: `<span class="flex-row" style="gap:8px;"><span>${escapeHtml(sign.codigo)}</span>${sign.es_nueva_2025 ? '<span class="count-tag accent">RD 465/2025</span>' : ''}</span>`,
    bodyHtml: `
      <div class="stack-md">
        <div class="sign-detail-frame">
          <img src="./data/${escapeHtml(sign.imagen)}" alt="${escapeHtml(sign.codigo + ' ' + sign.nombre)}" class="sign-detail-img" />
        </div>
        <div class="stack-sm">
          <div class="flex-between">
            <h4 style="margin:0;font-size:1.05rem;">${escapeHtml(sign.nombre)}</h4>
            <span class="count-tag">${escapeHtml(categoryLabel || sign.categoria)}</span>
          </div>
          <p class="small">${enrichGlossaryTerms(sign.descripcion)}</p>
          <p class="xs muted">Fuente gráfica: Dominio Público (Wikimedia Commons · Catálogo España ${sign.es_nueva_2025 ? 'RD 465/2025' : 'RGCir'}).</p>
        </div>
      </div>
    `,
    footerHtml: `<button type="button" class="btn btn-primary" data-modal-done>Cerrar</button>`,
  });

  document.querySelector('[data-modal-done]')?.addEventListener('click', closeActiveModal);
}
