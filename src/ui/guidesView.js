import {
  ADAS_GUIDE,
  BASICS_ROAD_PARTS,
  ITV_ZBE_DIGITAL,
  LEGAL_SOURCES,
  ORIGINAL_TRICKS,
  POINTS_TABLE,
  PRO_CARDS,
  REFORMS_2026,
  SPEED_MATRIX,
} from '../data/studyGuides.js';
import { enrichGlossaryTerms, filterGlossary } from '../data/glossary.js';
import { DGT_MANEUVERS } from '../data/maneuvers.js';
import { TRICK_SVGS } from '../data/trickIllustrations.js';
import { evaluateTachograph, formatMinutes } from '../core/tachograph.js';
import { ICONS, iconFor } from './icons.js';
import { buildSignsCatalogElement } from './signsView.js';
import { escapeHtml } from './utils.js';

// Ordered progressively from Level 1 fundamentals to advanced professional modules
const GUIDE_TABS = [
  { id: 'bases', label: '1. Bases y glosario', icon: 'graduation' },
  { id: 'senales', label: '2. Señales 2025', icon: 'sign' },
  { id: 'itv_zbe', label: '3. ITV · ZBE', icon: 'doc' },
  { id: 'velocidades', label: '4. Velocidades', icon: 'speed' },
  { id: 'puntos', label: '5. Puntos', icon: 'star' },
  { id: 'adas', label: '6. ADAS', icon: 'radar' },
  { id: 'novedades', label: '7. Novedades 2026', icon: 'spark' },
  { id: 'trucos', label: '8. 24 Trucos', icon: 'bulb' },
  { id: 'pro', label: '9. C · C+E · CAP', icon: 'truck' },
  { id: 'tacografo', label: '10. Tacógrafo UE', icon: 'clock' },
  { id: 'maniobras', label: '11. Maniobras DGT', icon: 'car' },
];

const DEFAULT_TACHO = {
  continuousDriveMin: 270,
  splitBreak: true,
  breakFirstMin: 15,
  breakSecondMin: 30,
  dailyDriveMin: 540,
  extendedDaysUsed: 1,
  weeklyDriveHours: 48,
  prevWeekDriveHours: 40,
  splitDailyRest: false,
  restFirstHours: 11,
  restSecondHours: 9,
  reducedRestsUsed: 1,
  weeklyRestHours: 45,
};

export function renderGuidesView(state, actions) {
  const activeTab = state.guideTab || 'bases';
  const tachoInput = state.tachoInput || DEFAULT_TACHO;

  const container = document.createElement('div');
  container.className = 'stack-lg';

  container.innerHTML = `
    <div class="stack-sm">
      <h1>Temario ordenado por nivel</h1>
      <p class="small muted">De los conceptos básicos al nivel examen. Toca cualquier <span class="term-demo">sigla subrayada</span> para ver su explicación.</p>
      <div class="tabs-wrap">
        <button type="button" class="tabs-scroll-btn" data-tabs-scroll="-220" aria-label="Desplazar pestañas a la izquierda">‹</button>
        <div class="tabs" id="guide-tabs" role="tablist" aria-label="Secciones del temario">
          ${GUIDE_TABS.map(
            (t) => `<button type="button" role="tab" aria-selected="${activeTab === t.id}" class="tab-btn ${activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">${iconFor(t.icon)}<span>${escapeHtml(t.label)}</span></button>`
          ).join('')}
        </div>
        <button type="button" class="tabs-scroll-btn" data-tabs-scroll="220" aria-label="Desplazar pestañas a la derecha">›</button>
      </div>
    </div>
    <div id="guide-panel" class="stack-md"></div>
  `;

  const panel = container.querySelector('#guide-panel');

  if (activeTab === 'bases') {
    const query = state.glossaryQuery || '';
    const filteredGlossary = filterGlossary(query);

    panel.innerHTML = `
      <section class="stack-sm">
        <h2>Lo esencial antes de empezar</h2>
        <div class="guide-grid">
          ${BASICS_ROAD_PARTS.map(
            (item) => `<article class="card stack-sm">
              <div class="flex-row" style="gap:8px;">
                <span class="mode-icon">${iconFor(item.icon)}</span>
                <h3>${escapeHtml(item.title)}</h3>
              </div>
              <p class="small muted">${enrichGlossaryTerms(item.body)}</p>
            </article>`
          ).join('')}
        </div>
      </section>

      <section class="stack-sm">
        <div class="flex-between">
          <h2 id="glossary-heading">Glosario de siglas y conceptos (${filteredGlossary.length})</h2>
          <div class="search-field" style="max-width:340px;">
            <span class="search-icon">${ICONS.search}</span>
            <input id="glossary-search" type="search" value="${escapeHtml(query)}" placeholder="Buscar sigla o descripción (MMA, freno, patinete…)" aria-label="Buscar por sigla o descripción en el glosario" />
          </div>
        </div>
        <div id="glossary-results">${buildGlossaryResultsHtml(filteredGlossary, query)}</div>
      </section>
    `;

    const gs = panel.querySelector('#glossary-search');
    const headingEl = panel.querySelector('#glossary-heading');
    const resultsEl = panel.querySelector('#glossary-results');
    gs?.addEventListener('input', () => {
      const val = gs.value;
      actions.setGlossaryQuery(val, { silent: true });
      const next = filterGlossary(val);
      if (headingEl) {
        headingEl.textContent = `Glosario de siglas y conceptos (${next.length})`;
      }
      if (resultsEl) {
        resultsEl.innerHTML = buildGlossaryResultsHtml(next, val);
      }
    });
  } else if (activeTab === 'senales') {
    panel.appendChild(buildSignsCatalogElement(state, actions));
  } else if (activeTab === 'itv_zbe') {
    panel.innerHTML = `
      <div class="guide-grid">
        ${ITV_ZBE_DIGITAL.map(
          (item) => `<article class="card stack-sm">
            <div class="flex-row" style="gap:8px;">
              <span class="mode-icon">${iconFor(item.icon)}</span>
              <h3>${escapeHtml(item.title)}</h3>
            </div>
            <p class="small muted">${enrichGlossaryTerms(item.body)}</p>
          </article>`
        ).join('')}
      </div>
    `;
  } else if (activeTab === 'velocidades') {
    panel.innerHTML = `
      <div class="flex-between">
        <p class="small muted">Todas las cifras están en <strong>km/h</strong>. Tabla optimizada para verse completa en móvil sin scroll lateral.</p>
      </div>
      <div class="table-wrap speed-table-wrap">
        <table class="data-table speed-table">
          <thead>
            <tr>
              <th>Vehículo / vía</th>
              <th>Autop.</th>
              <th>Conv.</th>
              <th>Mín.</th>
            </tr>
          </thead>
          <tbody>
            ${SPEED_MATRIX.map(
              (row) => `<tr>
                <td>
                  <span class="speed-cell-label">
                    <span class="mode-icon">${iconFor(row.icon)}</span>
                    <span>${enrichGlossaryTerms(row.group)}</span>
                  </span>
                </td>
                <td class="tabular speed-num">${escapeHtml(row.autopista)}</td>
                <td class="tabular speed-num">${escapeHtml(row.convencional)}</td>
                <td class="speed-min muted">${escapeHtml(row.minima)}</td>
              </tr>`
            ).join('')}
          </tbody>
        </table>
      </div>
      <div class="callout warn">
        <strong>Recuerda:</strong> Se suprimió el margen de +20 km/h para adelantar en convencionales. Al adelantar a ciclistas fuera de poblado (${enrichGlossaryTerms('RD 518/2026')}) hay que reducir al menos 20 km/h por debajo del límite de la vía. *Los cuadriciclos no ligeros no pueden ir por autopista salvo si cumplen velocidad mínima reglamentaria.
      </div>
    `;
  } else if (activeTab === 'puntos') {
    panel.innerHTML = `
      <article class="card stack-sm" style="border-color:var(--accent);">
        <div class="flex-row" style="gap:8px;">
          <span class="mode-icon">${ICONS.star}</span>
          <h2>¿Qué es el permiso por puntos?</h2>
        </div>
        <p class="small">${enrichGlossaryTerms(POINTS_TABLE.intro)}</p>
      </article>
      <div class="card stack-sm">
        <h3>Cómo sube y baja tu saldo</h3>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
          ${POINTS_TABLE.progression.map((p) => `<li class="small">${escapeHtml(p)}</li>`).join('')}
        </ul>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:110px;">Pérdida</th>
              <th>Principales infracciones (${enrichGlossaryTerms('RDL 6/2015')}, Anexos II y IV)</th>
            </tr>
          </thead>
          <tbody>
            ${POINTS_TABLE.infractions
              .map(
                (i) => `<tr>
                  <td><span class="count-tag ${i.pts === '6 puntos' ? 'danger' : i.pts === '4 puntos' ? 'warn' : ''}">${escapeHtml(i.pts)}</span></td>
                  <td class="small">${enrichGlossaryTerms(i.items)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (activeTab === 'adas') {
    panel.innerHTML = `
      <div class="callout">
        Los sistemas <strong>${enrichGlossaryTerms('ADAS')}</strong> ayudan a prevenir accidentes. En el examen suelen preguntar si <strong>solo avisan</strong> o si <strong>intervienen</strong> en volante/frenos.
      </div>
      <div class="table-wrap adas-table-wrap">
        <table class="data-table adas-table">
          <thead>
            <tr>
              <th>Siglas</th>
              <th>Tipo</th>
              <th>Función</th>
            </tr>
          </thead>
          <tbody>
            ${ADAS_GUIDE.map(
              (a) => `<tr>
                <td><strong>${enrichGlossaryTerms(a.code)}</strong></td>
                <td><span class="count-tag ${a.type.includes('Interviene') ? 'accent' : ''}">${escapeHtml(a.type)}</span></td>
                <td class="small muted">${escapeHtml(a.desc)}</td>
              </tr>`
            ).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (activeTab === 'novedades') {
    panel.innerHTML = `
      <div class="guide-grid">
        ${REFORMS_2026.map(
          (r) => `<article class="card stack-sm">
            <div class="flex-between">
              <span class="count-tag accent">${escapeHtml(r.badge)}</span>
              <span class="xs muted">${escapeHtml(r.kind)}</span>
            </div>
            <div class="flex-row" style="gap:8px;">
              <span class="mode-icon">${iconFor(r.icon)}</span>
              <h3>${escapeHtml(r.title)}</h3>
            </div>
            <p class="small muted">${enrichGlossaryTerms(r.body)}</p>
          </article>`
        ).join('')}
      </div>
      <div class="card stack-sm">
        <h3>Fuentes oficiales consultadas (${enrichGlossaryTerms('BOE')} / ${enrichGlossaryTerms('DOUE')} / ${enrichGlossaryTerms('DGT')})</h3>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;">
          ${LEGAL_SOURCES.map(
            (s) => `<li class="small"><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.name)}</a> <span class="xs muted">(${escapeHtml(s.status)}) — ${escapeHtml(s.note)}</span></li>`
          ).join('')}
        </ul>
      </div>
    `;
  } else if (activeTab === 'trucos') {
    panel.innerHTML = `
      <p class="small muted">24 reglas mnemotécnicas originales con apoyo visual para memorizar los puntos que más se preguntan en el examen.</p>
      <div class="trick-list">
        ${ORIGINAL_TRICKS.map(
          (tr) => `<article class="trick-card">
            <div class="trick-head">
              <div class="trick-num">${tr.n}</div>
              <strong>${escapeHtml(tr.title)}</strong>
            </div>
            ${TRICK_SVGS[tr.n] ? `<div class="trick-visual">${TRICK_SVGS[tr.n]}</div>` : ''}
            <p class="small muted">${enrichGlossaryTerms(tr.rule)}</p>
          </article>`
        ).join('')}
      </div>
    `;
  } else if (activeTab === 'pro') {
    panel.innerHTML = Object.values(PRO_CARDS)
      .map(
        (card) => `<article class="card stack-sm">
          <div class="flex-row" style="gap:8px;">
            <span class="mode-icon">${iconFor(card.icon)}</span>
            <h3>${escapeHtml(card.title)}</h3>
          </div>
          <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
            ${card.points.map((p) => `<li class="small muted">${enrichGlossaryTerms(p)}</li>`).join('')}
          </ul>
        </article>`
      )
      .join('');
  } else if (activeTab === 'tacografo') {
    panel.innerHTML = buildTachoHtml(tachoInput);
    bindTachoEvents(panel, tachoInput, actions);
  } else if (activeTab === 'maniobras') {
    panel.innerHTML = `
      <section class="stack-sm">
        <h2>Maniobras en circuito cerrado (Anexo V RGCon)</h2>
        <p class="small muted">Fichas visuales orientativas de las maniobras del examen práctico para permisos B, C, C+E y motos (AM / A1 / A2 / A).</p>
        <div class="guide-grid">
          ${DGT_MANEUVERS.map(
            (m) => `<article class="card stack-sm">
              <div class="flex-between">
                <h3>${escapeHtml(m.code)} · ${escapeHtml(m.title)}</h3>
                <span class="count-tag accent">${escapeHtml(m.group)}</span>
              </div>
              <div style="width:100%;max-width:420px;margin:0 auto;">${m.svg}</div>
              <div class="xs muted"><strong>Dimensiones:</strong> ${escapeHtml(m.dimensions)}</div>
              <p class="small muted">${enrichGlossaryTerms(m.summary)}</p>
              <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;">
                ${m.tips.map((t) => `<li class="xs">${enrichGlossaryTerms(t)}</li>`).join('')}
              </ul>
              <div class="callout warn xs"><strong>Error eliminatorio:</strong> ${enrichGlossaryTerms(m.eliminatory)}</div>
            </article>`
          ).join('')}
        </div>
      </section>
    `;
  }

  container.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => actions.setGuideTab(btn.dataset.tab));
  });

  const guideTabsEl = container.querySelector('#guide-tabs');
  container.querySelectorAll('[data-tabs-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      guideTabsEl?.scrollBy({ left: Number(btn.dataset.tabsScroll), behavior: 'smooth' });
    });
  });

  return container;
}

function buildTachoHtml(input) {
  const res = evaluateTachograph(input);
  return `
    <div class="card stack-sm">
      <div class="flex-row" style="gap:8px;">
        <span class="mode-icon">${ICONS.info}</span>
        <h2>¿Qué es el Tacógrafo UE y para qué sirve?</h2>
      </div>
      <p class="small muted">${enrichGlossaryTerms('El tacógrafo digital es un aparato electrónico obligatorio en la Unión Europea para vehículos de transporte de mercancías de más de 3.500 kg de MMA y de viajeros de más de 9 plazas (incluido el conductor). Su objetivo es evitar la fatiga al volante y garantizar la seguridad vial y una competencia justa (permisos C, C+E y CAP).')}</p>
      <p class="small muted">${enrichGlossaryTerms('Registra automáticamente velocidad, distancia recorrida y cuatro actividades (conducción, otros trabajos, disponibilidad y pausa o descanso) en la tarjeta personal del conductor. En controles en carretera se revisa el día en curso más los 56 días anteriores; las descargas obligatorias son cada 28 días (tarjeta) y cada 90 días (memoria del vehículo).')}</p>
      <div class="tacho-rules-grid">
        <div class="tacho-rule-chip">
          <strong>Pausa obligatoria</strong>
          <span class="xs muted">Tras 4 h 30 min seguidas → 45 min seguidos, o fraccionada en 15 + 30 min (en ese orden).</span>
        </div>
        <div class="tacho-rule-chip">
          <strong>Conducción diaria</strong>
          <span class="xs muted">Máximo 9 h al día (ampliable a 10 h como máximo 2 veces por semana).</span>
        </div>
        <div class="tacho-rule-chip">
          <strong>Semanal y bisemanal</strong>
          <span class="xs muted">Máximo 56 h en una semana y 90 h acumuladas en dos semanas consecutivas.</span>
        </div>
        <div class="tacho-rule-chip">
          <strong>Descansos</strong>
          <span class="xs muted">Diario: 11 h (o 3 + 9 h; reducido 9 h máx. 3 veces). Semanal: 45 h (reducido 24 h con compensación).</span>
        </div>
      </div>
    </div>

    <div class="card stack-md">
      <div class="flex-between">
        <div>
          <h2>Simulador de Tacógrafo UE</h2>
          <p class="small muted">Comprueba una jornada frente al Reglamento (CE) 561/2006.</p>
        </div>
        <span class="count-tag ${res.allOk ? 'ok' : 'danger'}">${res.allOk ? 'Jornada reglamentaria' : 'Incumplimiento'}</span>
      </div>

      <div class="field-grid">
        <div class="field">
          <label for="tg-cont">Conducción ininterrumpida (<span class="tabular">${formatMinutes(input.continuousDriveMin)}</span>)</label>
          <input id="tg-cont" type="range" min="60" max="360" step="15" value="${input.continuousDriveMin}" data-tacho="continuousDriveMin" />
        </div>
        <div class="field">
          <label for="tg-split">Modo de pausa</label>
          <select id="tg-split" data-tacho="splitBreak">
            <option value="false" ${!input.splitBreak ? 'selected' : ''}>Pausa continua (45 min)</option>
            <option value="true" ${input.splitBreak ? 'selected' : ''}>Fraccionada (15 + 30 min)</option>
          </select>
        </div>
        <div class="field">
          <label for="tg-b1">${input.splitBreak ? '1.ª pausa (min)' : 'Pausa continua (min)'}</label>
          <input id="tg-b1" type="number" min="0" max="120" value="${input.breakFirstMin}" data-tacho="breakFirstMin" />
        </div>
        ${
          input.splitBreak
            ? `<div class="field">
                <label for="tg-b2">2.ª pausa (min)</label>
                <input id="tg-b2" type="number" min="0" max="120" value="${input.breakSecondMin}" data-tacho="breakSecondMin" />
              </div>`
            : `<div class="field">
                <label for="tg-ext">Días de 10 h usados esta semana (máx. 2)</label>
                <input id="tg-ext" type="number" min="0" max="7" value="${input.extendedDaysUsed}" data-tacho="extendedDaysUsed" />
              </div>`
        }
        <div class="field">
          <label for="tg-daily">Conducción diaria total (<span class="tabular">${formatMinutes(input.dailyDriveMin)}</span>)</label>
          <input id="tg-daily" type="range" min="180" max="690" step="15" value="${input.dailyDriveMin}" data-tacho="dailyDriveMin" />
        </div>
        ${
          input.splitBreak
            ? `<div class="field">
                <label for="tg-ext">Días de 10 h usados esta semana (máx. 2)</label>
                <input id="tg-ext" type="number" min="0" max="7" value="${input.extendedDaysUsed}" data-tacho="extendedDaysUsed" />
              </div>`
            : ''
        }
        <div class="field">
          <label for="tg-week">Horas semana actual (máx. 56 h)</label>
          <input id="tg-week" type="number" min="0" max="70" value="${input.weeklyDriveHours}" data-tacho="weeklyDriveHours" />
        </div>
        <div class="field">
          <label for="tg-prev">Horas semana anterior (bisemanal ≤ 90 h)</label>
          <input id="tg-prev" type="number" min="0" max="56" value="${input.prevWeekDriveHours}" data-tacho="prevWeekDriveHours" />
        </div>
        <div class="field">
          <label for="tg-rsplit">Descanso diario</label>
          <select id="tg-rsplit" data-tacho="splitDailyRest">
            <option value="false" ${!input.splitDailyRest ? 'selected' : ''}>Continuo (normal 11 h / reducido 9 h)</option>
            <option value="true" ${input.splitDailyRest ? 'selected' : ''}>Fraccionado (3 h + 9 h = 12 h)</option>
          </select>
        </div>
        <div class="field">
          <label for="tg-r1">${input.splitDailyRest ? '1.er tramo descanso (h)' : 'Duración descanso diario (h)'}</label>
          <input id="tg-r1" type="number" min="1" max="24" value="${input.restFirstHours}" data-tacho="restFirstHours" />
        </div>
        ${
          input.splitDailyRest
            ? `<div class="field">
                <label for="tg-r2">2.º tramo descanso (h)</label>
                <input id="tg-r2" type="number" min="1" max="24" value="${input.restSecondHours}" data-tacho="restSecondHours" />
              </div>`
            : `<div class="field">
                <label for="tg-rred">Descansos reducidos usados (máx. 3)</label>
                <input id="tg-rred" type="number" min="0" max="6" value="${input.reducedRestsUsed}" data-tacho="reducedRestsUsed" />
              </div>`
        }
        <div class="field">
          <label for="tg-wrest">Descanso semanal (h)</label>
          <input id="tg-wrest" type="number" min="0" max="72" value="${input.weeklyRestHours}" data-tacho="weeklyRestHours" />
        </div>
      </div>

      <div class="callout">
        Margen disponible esta semana (sin rebasar 56 h ni 90 h bisemanales): <strong class="tabular">${res.remainingWeekHours} h</strong>
      </div>

      <div class="check-list">
        ${res.checks
          .map(
            (c) => `<div class="check-item ${c.ok ? 'ok' : 'fail'}">
              <span class="check-dot" aria-hidden="true">${c.ok ? '✓' : '✕'}</span>
              <div>
                <div class="small" style="font-weight:700;">${escapeHtml(c.title)}</div>
                <div class="xs muted">${escapeHtml(c.detail)}</div>
              </div>
            </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function bindTachoEvents(panel, input, actions) {
  panel.querySelectorAll('[data-tacho]').forEach((el) => {
    const key = el.dataset.tacho;
    const handler = () => {
      let val;
      if (el.tagName === 'SELECT') val = el.value === 'true';
      else val = Number(el.value) || 0;
      const next = { ...input, [key]: val };
      if (key === 'splitBreak' && val) {
        next.breakFirstMin = 15;
        next.breakSecondMin = 30;
      } else if (key === 'splitBreak' && !val) {
        next.breakFirstMin = 45;
      }
      if (key === 'splitDailyRest' && val) {
        next.restFirstHours = 3;
        next.restSecondHours = 9;
      } else if (key === 'splitDailyRest' && !val) {
        next.restFirstHours = 11;
      }
      actions.setTachoInput(next);
    };
    el.addEventListener('change', handler);
  });
}

function buildGlossaryResultsHtml(filteredGlossary, query) {
  if (filteredGlossary.length === 0) {
    return `<div class="callout">No se encontraron siglas ni descripciones para «${escapeHtml(query.trim())}».</div>`;
  }
  return `<div class="glossary-grid">
    ${filteredGlossary
      .map(
        (g) => `<article class="card card-tight stack-sm">
          <div class="flex-between">
            <span class="flex-row" style="gap:8px;">
              <span class="mode-icon">${iconFor(g.icon)}</span>
              <strong>${escapeHtml(g.term)}</strong>
            </span>
            <span class="count-tag">${escapeHtml(g.category)}</span>
          </div>
          <div class="xs" style="font-weight:600;color:var(--accent);">${escapeHtml(g.fullName)}</div>
          <p class="xs muted">${escapeHtml(g.shortDef)}</p>
          ${g.example ? `<p class="xs"><strong>Ej.:</strong> ${escapeHtml(g.example)}</p>` : ''}
        </article>`
      )
      .join('')}
  </div>`;
}
