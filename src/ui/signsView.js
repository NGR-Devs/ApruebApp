import { normalizeSearchText } from '../data/glossary.js';
import { SIGN_SHAPES_GUIDE } from '../data/studyGuides.js';
import { ICONS, iconFor } from './icons.js';
import { showSignModal } from './modal.js';
import { escapeHtml } from './utils.js';

export const SIGN_CATEGORIES = [
  { id: 'all', label: 'Todas' },
  { id: 'peligro', label: 'Peligro (P)' },
  { id: 'prioridad', label: 'Prioridad' },
  { id: 'prohibicion', label: 'Prohibición' },
  { id: 'restriccion', label: 'Restricción' },
  { id: 'obligacion', label: 'Obligación' },
  { id: 'fin_prohibicion', label: 'Fin prohib.' },
  { id: 'indicacion', label: 'Indicación (S)' },
  { id: 'carriles', label: 'Carriles' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'orientacion', label: 'Orientación e hitos' },
  { id: 'paneles', label: 'Paneles (S-8/9)' },
  { id: 'obras', label: 'Obras' },
];

const CAT_LABEL = Object.fromEntries(SIGN_CATEGORIES.map((c) => [c.id, c.label]));

export function buildSignsCatalogElement(state, actions) {
  const signs = state.signs || [];
  const filterCat = state.signsCategory || 'all';
  const only2025 = Boolean(state.signsOnly2025);
  const query = normalizeSearchText(state.signsQuery || '');
  const queryTokens = query ? query.split(/\s+/).filter(Boolean) : [];

  const wrap = document.createElement('div');
  wrap.className = 'stack-md';

  const filtered = signs.filter((s) => {
    if (filterCat !== 'all' && s.categoria !== filterCat) return false;
    if (only2025 && !s.es_nueva_2025) return false;
    if (queryTokens.length > 0) {
      const hay = normalizeSearchText(`${s.codigo} ${s.nombre} ${s.descripcion} ${s.categoria}`);
      if (!queryTokens.every((tok) => hay.includes(tok))) return false;
    }
    return true;
  });

  const new2025Count = signs.filter((s) => s.es_nueva_2025).length;

  wrap.innerHTML = `
    <section class="card stack-sm">
      <div class="flex-between">
        <div>
          <h2 style="font-size:1.15rem;">Cómo leer cualquier señal (forma y color)</h2>
          <p class="xs muted">Aprende la forma primero: te ayuda a descartar opciones aunque nunca hayas visto el dibujo.</p>
        </div>
        <button type="button" class="btn btn-sm btn-primary" data-signs-quiz ${filtered.length < 3 ? 'disabled' : ''}>
          ${ICONS.bolt}<span>Test visual (${Math.min(15, filtered.length)})</span>
        </button>
      </div>
      <div class="shapes-grid">
        ${SIGN_SHAPES_GUIDE.map(
          (g) => `<div class="shape-chip">
            <span class="mode-icon">${iconFor(g.icon)}</span>
            <div>
              <div class="xs" style="font-weight:700;">${escapeHtml(g.shape)} · <span class="muted">${escapeHtml(g.meaning)}</span></div>
              <div class="xs muted">${escapeHtml(g.example)}</div>
            </div>
          </div>`
        ).join('')}
      </div>
    </section>

    <section class="card card-tight stack-sm">
      <div class="signs-toolbar">
        <div class="search-field">
          <span class="search-icon">${ICONS.search}</span>
          <input id="signs-search" type="search" value="${escapeHtml(state.signsQuery || '')}" placeholder="Buscar por código o nombre (ej. vado, S-117, S-574, S-50d, P-24a)…" aria-label="Buscar señales de tráfico" />
        </div>
        <button type="button" class="btn btn-sm ${only2025 ? 'btn-primary' : ''}" data-signs-2025 aria-pressed="${only2025}">
          ${ICONS.spark}<span>Solo RD 465/2025 (${new2025Count})</span>
        </button>
      </div>

      <div class="tabs-wrap">
        <button type="button" class="tabs-scroll-btn" data-tabs-scroll="-220" aria-label="Desplazar categorías a la izquierda">‹</button>
        <div class="tabs signs-cat-tabs" role="tablist" aria-label="Categorías de señales">
          ${SIGN_CATEGORIES.map(
            (c) => `<button type="button" role="tab" aria-selected="${filterCat === c.id}" class="tab-btn ${filterCat === c.id ? 'active' : ''}" data-sign-cat="${c.id}">${escapeHtml(c.label)}</button>`
          ).join('')}
        </div>
        <button type="button" class="tabs-scroll-btn" data-tabs-scroll="220" aria-label="Desplazar categorías a la derecha">›</button>
      </div>

      <div class="xs muted tabular">Mostrando ${filtered.length} de ${signs.length} señales oficiales (SVG en Dominio Público). Toca una señal para ampliarla.</div>
    </section>

    ${
      filtered.length === 0
        ? `<div class="callout">No se encontraron señales con ese filtro. Prueba con otro código o desactiva «Solo RD 465/2025».</div>`
        : `<div class="signs-grid">
            ${filtered
              .map(
                (s) => `<button type="button" class="sign-card" data-sign-code="${escapeHtml(s.codigo)}">
                  <div class="sign-card-top">
                    <span class="sign-code">${escapeHtml(s.codigo)}</span>
                    ${s.es_nueva_2025 ? '<span class="count-tag accent" style="font-size:0.65rem;padding:1px 6px;">2025</span>' : ''}
                  </div>
                  <div class="sign-card-media">
                    <img src="./data/${escapeHtml(s.imagen)}" alt="${escapeHtml(s.codigo + ' ' + s.nombre)}" loading="lazy" decoding="async" />
                  </div>
                  <span class="sign-card-name">${escapeHtml(s.nombre)}</span>
                </button>`
              )
              .join('')}
          </div>`
    }
  `;

  const searchInput = wrap.querySelector('#signs-search');
  let debounce = null;
  searchInput?.addEventListener('input', () => {
    clearTimeout(debounce);
    const val = searchInput.value;
    debounce = setTimeout(() => {
      actions.setSignsFilter({ query: val });
    }, 180);
  });

  wrap.querySelector('[data-signs-2025]')?.addEventListener('click', () => {
    actions.setSignsFilter({ only2025: !only2025 });
  });

  wrap.querySelectorAll('[data-sign-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      actions.setSignsFilter({ category: btn.dataset.signCat });
    });
  });

  const catTabs = wrap.querySelector('.signs-cat-tabs');
  wrap.querySelectorAll('[data-tabs-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      catTabs?.scrollBy({ left: Number(btn.dataset.tabsScroll), behavior: 'smooth' });
    });
  });

  wrap.querySelector('[data-signs-quiz]')?.addEventListener('click', () => {
    actions.startSignsQuiz({
      category: filterCat,
      only2025,
      count: Math.min(15, filtered.length),
    });
  });

  wrap.querySelectorAll('[data-sign-code]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sign = signs.find((x) => x.codigo === btn.dataset.signCode);
      if (sign) showSignModal(sign, CAT_LABEL[sign.categoria] || sign.categoria);
    });
  });

  return wrap;
}
