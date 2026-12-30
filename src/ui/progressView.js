import { LICENSE_META, LICENSE_ORDER } from '../core/config.js';
import { calculateReadiness } from '../core/readiness.js';
import { getDueReviewQuestions } from '../core/spacedRepetition.js';
import { escapeHtml, formatShortDate, formatTimer } from './utils.js';

export function renderProgressView(state, actions) {
  const lic = state.activeLicense;
  const questions = state.banks[lic] || [];
  const readiness = calculateReadiness({
    questions,
    licenseType: lic,
    statsMap: state.statsMap,
    examHistory: state.examHistory,
  });

  const masteredCount = questions.filter((q) => state.statsMap[q.id]?.mastered).length;
  const dueCount = getDueReviewQuestions(questions, state.statsMap).length;
  const history = state.examHistory.filter((e) => e.licenseType === lic).slice(0, 20);

  const container = document.createElement('div');
  container.className = 'stack-lg';

  container.innerHTML = `
    <div class="flex-between">
      <div>
        <h1>Progreso y preparación</h1>
        <p class="small muted">Los 4 criterios deben cumplirse a la vez para marcar el permiso como listo.</p>
      </div>
      <div class="license-strip" role="tablist" aria-label="Filtrar progreso por permiso">
        ${LICENSE_ORDER.map((id) => {
          const active = id === lic;
          return `<button type="button" role="tab" aria-selected="${active}" class="license-pill ${active ? 'active' : ''}" data-license="${id}">${escapeHtml(LICENSE_META[id].shortName)}</button>`;
        }).join('')}
      </div>
    </div>

    <section class="stat-strip" aria-label="Resumen de métricas">
      <div class="stat-cell">
        <div class="xs muted">Preparación</div>
        <div class="stat-cell-val tabular">${readiness.score}%</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Dominadas (3 seguidas)</div>
        <div class="stat-cell-val tabular">${masteredCount} / ${questions.length}</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Pendientes de repaso</div>
        <div class="stat-cell-val tabular">${dueCount}</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Racha de estudio</div>
        <div class="stat-cell-val tabular">${state.studyStreak?.count || 0} d</div>
      </div>
    </section>

    <section class="stack-sm">
      <div class="flex-between">
        <h2>Índice de preparación (${escapeHtml(LICENSE_META[lic].name)})</h2>
        <span class="count-tag ${readiness.ready ? 'ok' : 'warn'}">${readiness.ready ? 'Listo para examen' : 'En progreso'}</span>
      </div>
      <div class="guide-grid">
        ${readiness.criteria
          .map(
            (c) => `<div class="criteria-card">
              <div class="flex-between">
                <strong>${escapeHtml(c.label)}</strong>
                <span class="count-tag ${c.met ? 'ok' : ''} tabular">${escapeHtml(c.valueText)}</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill ${c.met ? 'ok' : ''}" style="width:${c.progress}%"></div>
              </div>
              <div class="flex-between xs muted">
                <span>${escapeHtml(c.detail)}</span>
                <span>Objetivo: ${escapeHtml(c.targetText)}</span>
              </div>
            </div>`
          )
          .join('')}
      </div>
    </section>

    <section class="stack-sm">
      <h2>Dominio por bloque</h2>
      <div class="topic-list">
        ${readiness.topicStats
          .map((t) => {
            const cls = t.attempts === 0 ? '' : t.accuracyPct >= 88 ? 'ok' : t.accuracyPct >= 70 ? 'warn' : 'danger';
            return `<div class="criteria-card">
              <div class="flex-between">
                <span class="topic-title">${escapeHtml(t.label)}</span>
                <span class="count-tag ${cls} tabular">${t.attempts > 0 ? `${t.accuracyPct}%` : 'Sin datos'}</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill ${cls}" style="width:${t.attempts > 0 ? t.accuracyPct : 0}%"></div>
              </div>
              <span class="xs muted tabular">${t.correct} aciertos de ${t.attempts} intentos (${t.answeredUnique}/${t.total} únicas)</span>
            </div>`;
          })
          .join('')}
      </div>
    </section>

    <section class="stack-sm">
      <h2>Historial de tests (${escapeHtml(LICENSE_META[lic].shortName)})</h2>
      ${
        history.length === 0
          ? `<div class="callout">Todavía no has completado ningún test para ${escapeHtml(LICENSE_META[lic].name)}. Empieza con un simulacro o test rápido desde Inicio.</div>`
          : `<div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Modo</th>
                    <th>Resultado</th>
                    <th>Tiempo</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  ${history
                    .map((ex) => {
                      const scoreText =
                        ex.scoringType === 'points'
                          ? `${ex.score} pts`
                          : `${ex.errors} ${ex.errors === 1 ? 'fallo' : 'fallos'} (${ex.accuracyPct}%)`;
                      return `<tr>
                        <td class="small tabular">${escapeHtml(formatShortDate(ex.finishedAt))}</td>
                        <td class="small">${escapeHtml(ex.title)}</td>
                        <td class="small tabular"><strong>${escapeHtml(scoreText)}</strong></td>
                        <td class="small tabular">${escapeHtml(formatTimer(ex.elapsedSeconds || 0))}</td>
                        <td><span class="count-tag ${ex.passed ? 'ok' : 'danger'}">${ex.passed ? 'APTO' : 'NO APTO'}</span></td>
                      </tr>`;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>`
      }
    </section>
  `;

  container.querySelectorAll('[data-license]').forEach((btn) => {
    btn.addEventListener('click', () => actions.selectLicense(btn.dataset.license));
  });

  return container;
}
