import {
  ADAS_GUIDE,
  ITV_ZBE_DIGITAL,
  LEGAL_SOURCES,
  ORIGINAL_TRICKS,
  POINTS_TABLE,
  PRO_CARDS,
  REFORMS_2026,
  SPEED_MATRIX,
} from '../data/studyGuides.js';
import { evaluateTachograph, formatMinutes } from '../core/tachograph.js';
import { escapeHtml } from './utils.js';

const GUIDE_TABS = [
  { id: 'novedades', label: 'Novedades 2026' },
  { id: 'velocidades', label: 'Velocidades' },
  { id: 'puntos', label: 'Puntos' },
  { id: 'itv_zbe', label: 'ITV · ZBE · Digital' },
  { id: 'adas', label: 'ADAS' },
  { id: 'trucos', label: '13 Trucos' },
  { id: 'pro', label: 'C · C+E · CAP' },
  { id: 'tacografo', label: 'Tacógrafo UE' },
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
  const activeTab = state.guideTab || 'novedades';
  const tachoInput = state.tachoInput || DEFAULT_TACHO;

  const container = document.createElement('div');
  container.className = 'stack-lg';

  container.innerHTML = `
    <div class="stack-sm">
      <h1>Temario de repaso rápido</h1>
      <p class="small muted">Solo contenido útil para aprobar el teórico (edición verificada dic-2026).</p>
      <div class="tabs" role="tablist" aria-label="Secciones del temario">
        ${GUIDE_TABS.map(
          (t) => `<button type="button" role="tab" aria-selected="${activeTab === t.id}" class="tab-btn ${activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">${escapeHtml(t.label)}</button>`
        ).join('')}
      </div>
    </div>
    <div id="guide-panel" class="stack-md"></div>
  `;

  const panel = container.querySelector('#guide-panel');

  if (activeTab === 'novedades') {
    panel.innerHTML = `
      <div class="guide-grid">
        ${REFORMS_2026.map(
          (r) => `<article class="card stack-sm">
            <div class="flex-between">
              <span class="count-tag accent">${escapeHtml(r.badge)}</span>
              <span class="xs muted">${escapeHtml(r.kind)}</span>
            </div>
            <h3>${escapeHtml(r.title)}</h3>
            <p class="small muted">${escapeHtml(r.body)}</p>
          </article>`
        ).join('')}
      </div>
      <div class="card stack-sm">
        <h3>Fuentes oficiales consultadas (BOE / DOUE / DGT)</h3>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;">
          ${LEGAL_SOURCES.map(
            (s) => `<li class="small"><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.name)}</a> <span class="xs muted">(${escapeHtml(s.status)}) — ${escapeHtml(s.note)}</span></li>`
          ).join('')}
        </ul>
      </div>
    `;
  } else if (activeTab === 'velocidades') {
    panel.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Vehículo / Vía</th>
              <th>Autopista / Autovía</th>
              <th>Convencional / Urbana</th>
              <th>Mínima / Notas</th>
            </tr>
          </thead>
          <tbody>
            ${SPEED_MATRIX.map(
              (row) => `<tr>
                <td><strong>${escapeHtml(row.group)}</strong></td>
                <td class="tabular">${escapeHtml(row.autopista)}</td>
                <td class="tabular">${escapeHtml(row.convencional)}</td>
                <td class="xs muted">${escapeHtml(row.minima)}</td>
              </tr>`
            ).join('')}
          </tbody>
        </table>
      </div>
      <div class="callout warn">
        <strong>Recuerda:</strong> Se suprimió el margen de +20 km/h para adelantar en convencionales. Al adelantar a ciclistas fuera de poblado (RD 518/2026) hay que reducir al menos 20 km/h por debajo del límite de la vía. *Los cuadriciclos no ligeros no pueden circular por autopista salvo si cumplen potencia/velocidad mínima reglamentaria.
      </div>
    `;
  } else if (activeTab === 'puntos') {
    panel.innerHTML = `
      <div class="card stack-sm">
        <h3>Saldo y recuperación</h3>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
          ${POINTS_TABLE.progression.map((p) => `<li class="small">${escapeHtml(p)}</li>`).join('')}
        </ul>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:140px;">Pérdida</th>
              <th>Principales infracciones (Anexos II y IV RDL 6/2015)</th>
            </tr>
          </thead>
          <tbody>
            ${POINTS_TABLE.infractions
              .map(
                (i) => `<tr>
                  <td><span class="count-tag ${i.pts === '6 puntos' ? 'danger' : i.pts === '4 puntos' ? 'warn' : ''}">${escapeHtml(i.pts)}</span></td>
                  <td class="small">${escapeHtml(i.items)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (activeTab === 'itv_zbe') {
    panel.innerHTML = `
      <div class="guide-grid">
        ${ITV_ZBE_DIGITAL.map(
          (item) => `<article class="card stack-sm">
            <h3>${escapeHtml(item.title)}</h3>
            <p class="small muted">${escapeHtml(item.body)}</p>
          </article>`
        ).join('')}
      </div>
    `;
  } else if (activeTab === 'adas') {
    panel.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:120px;">Siglas</th>
              <th style="width:130px;">Actuación</th>
              <th>Qué hace</th>
            </tr>
          </thead>
          <tbody>
            ${ADAS_GUIDE.map(
              (a) => `<tr>
                <td><strong>${escapeHtml(a.code)}</strong></td>
                <td><span class="count-tag ${a.type.includes('Interviene') ? 'accent' : ''}">${escapeHtml(a.type)}</span></td>
                <td class="small muted">${escapeHtml(a.desc)}</td>
              </tr>`
            ).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (activeTab === 'trucos') {
    panel.innerHTML = `
      <p class="small muted">Reglas mnemotécnicas originales redactadas para memorizar los puntos que más se preguntan.</p>
      <div class="trick-list">
        ${ORIGINAL_TRICKS.map(
          (tr) => `<article class="trick-card">
            <div class="trick-num">${tr.n}</div>
            <div class="stack-sm" style="gap:4px;">
              <strong>${escapeHtml(tr.title)}</strong>
              <p class="small muted">${escapeHtml(tr.rule)}</p>
            </div>
          </article>`
        ).join('')}
      </div>
    `;
  } else if (activeTab === 'pro') {
    panel.innerHTML = Object.values(PRO_CARDS)
      .map(
        (card) => `<article class="card stack-sm">
          <h3>${escapeHtml(card.title)}</h3>
          <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
            ${card.points.map((p) => `<li class="small muted">${escapeHtml(p)}</li>`).join('')}
          </ul>
        </article>`
      )
      .join('');
  } else if (activeTab === 'tacografo') {
    panel.innerHTML = buildTachoHtml(tachoInput);
    bindTachoEvents(panel, tachoInput, actions);
  }

  container.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => actions.setGuideTab(btn.dataset.tab));
  });

  return container;
}

function buildTachoHtml(input) {
  const res = evaluateTachograph(input);
  return `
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
    el.addEventListener(el.type === 'range' ? 'change' : 'change', handler);
  });
}
