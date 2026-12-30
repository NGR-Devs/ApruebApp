import { LICENSE_META, LICENSE_ORDER } from '../core/config.js';
import { getDueReviewQuestions } from '../core/spacedRepetition.js';
import { calculateReadiness } from '../core/readiness.js';
import { ICONS } from './icons.js';
import { escapeHtml } from './utils.js';

export function renderHomeView(state, actions) {
  const lic = state.activeLicense;
  const meta = LICENSE_META[lic];
  const questions = state.banks[lic] || [];
  const readiness = calculateReadiness({
    questions,
    licenseType: lic,
    statsMap: state.statsMap,
    examHistory: state.examHistory,
  });

  const dueCount = getDueReviewQuestions(questions, state.statsMap).length;
  const trapCount = questions.filter((q) => q.is_trap).length;
  const updateCount = questions.filter((q) => q.is_update_2026).length;
  const circumference = 2 * Math.PI * 40;
  const dashOffset = circumference * (1 - readiness.score / 100);
  const quickCount = state.quickCount || 10;
  const streakDays = state.studyStreak?.count || 0;

  const container = document.createElement('div');
  container.className = 'stack-lg';

  container.innerHTML = `
    <div class="stack-sm">
      <div class="license-strip" role="tablist" aria-label="Selector de permiso">
        ${LICENSE_ORDER.map((id) => {
          const m = LICENSE_META[id];
          const active = id === lic;
          return `<button type="button" role="tab" aria-selected="${active}" class="license-pill ${active ? 'active' : ''}" data-license="${id}">${escapeHtml(m.name)}</button>`;
        }).join('')}
      </div>
    </div>

    <section class="card home-hero" aria-labelledby="home-heading">
      <div>
        <div class="hero-eyebrow">${escapeHtml(meta.subtitle)}</div>
        <h1 id="home-heading">${escapeHtml(meta.name)}</h1>
        <p class="hero-sub">${escapeHtml(meta.ruleSummary)}</p>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary" data-start="official">
            ${ICONS.clock}
            <span>Simulacro oficial</span>
          </button>
          ${
            lic === 'CAP'
              ? `<button type="button" class="btn" data-start="cap_express">${ICONS.bolt}<span>Exprés (25 preg.)</span></button>`
              : `<button type="button" class="btn" data-start="quick">${ICONS.bolt}<span>Test rápido (${quickCount})</span></button>`
          }
        </div>
      </div>

      <div class="hero-ring-wrap">
        <div class="ring" aria-label="Índice de preparación ${readiness.score}%">
          <svg viewBox="0 0 96 96">
            <circle class="ring-track" cx="48" cy="48" r="40" />
            <circle class="ring-fill" cx="48" cy="48" r="40"
              stroke-dasharray="${circumference.toFixed(1)}"
              stroke-dashoffset="${dashOffset.toFixed(1)}" />
          </svg>
          <div class="ring-label">
            <span class="ring-value tabular">${readiness.score}%</span>
            <span class="ring-caption">${readiness.ready ? 'Preparado' : 'En curso'}</span>
          </div>
        </div>
        <div class="hero-kpis">
          <div class="kpi-line">Racha diaria: <strong class="tabular">${streakDays} ${streakDays === 1 ? 'día' : 'días'}</strong></div>
          <div class="kpi-line">Cobertura: <strong class="tabular">${readiness.coveredCount}/${readiness.totalQuestions}</strong></div>
          <div class="kpi-line">Simulacros seguidos: <strong class="tabular">${readiness.safeStreak}/${readiness.streakTarget}</strong></div>
        </div>
      </div>
    </section>

    <section class="stack-sm" aria-label="Modos de práctica">
      <div class="section-header">
        <h2>Modos de estudio</h2>
        <span class="xs muted">Banco propio · v${escapeHtml(state.manifest?.schema_version || '2026.12.1')}</span>
      </div>
      <div class="modes-grid">
        <button type="button" class="mode-card" data-start="review" ${dueCount === 0 ? 'disabled' : ''}>
          <div class="mode-head">
            <span class="mode-icon">${ICONS.repeat}</span>
            <span class="count-tag ${dueCount > 0 ? 'danger' : ''}">${dueCount} pend.</span>
          </div>
          <strong>Repaso de fallos</strong>
          <span class="xs muted">Repetición espaciada 1 · 3 · 7 · 14 días</span>
        </button>

        <button type="button" class="mode-card" data-start="traps" ${trapCount === 0 ? 'disabled' : ''}>
          <div class="mode-head">
            <span class="mode-icon">${ICONS.alert}</span>
            <span class="count-tag ${trapCount > 0 ? 'warn' : ''}">${trapCount} preg.</span>
          </div>
          <strong>Solo trampas</strong>
          <span class="xs muted">Matices legales y enunciados frecuentes</span>
        </button>

        <button type="button" class="mode-card" data-start="updates_2026" ${updateCount === 0 ? 'disabled' : ''}>
          <div class="mode-head">
            <span class="mode-icon">${ICONS.spark}</span>
            <span class="count-tag ${updateCount > 0 ? 'accent' : ''}">${updateCount} preg.</span>
          </div>
          <strong>Novedades 2026</strong>
          <span class="xs muted">Baliza V-16, RD 518/2026 y Dir. UE 2025/2205</span>
        </button>

        <div class="mode-card" style="cursor:default;">
          <div class="mode-head">
            <span class="mode-icon">${ICONS.bolt}</span>
            <span class="count-tag">Libre</span>
          </div>
          <strong>Test configurable</strong>
          <div class="seg-group" role="group" aria-label="Número de preguntas">
            ${[10, 20, 30]
              .map(
                (n) =>
                  `<button type="button" class="seg-btn ${quickCount === n ? 'active' : ''}" data-quick="${n}">${n}</button>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="stack-sm" aria-label="Bloques temáticos">
      <div class="section-header">
        <h2>Bloques temáticos</h2>
        <span class="xs muted">${readiness.topicStats.length} bloques · feedback inmediato</span>
      </div>
      <div class="topic-list">
        ${readiness.topicStats
          .map((t) => {
            const barClass =
              t.attempts === 0 ? '' : t.accuracyPct >= 88 ? 'ok' : t.accuracyPct >= 70 ? 'warn' : 'danger';
            return `<button type="button" class="topic-row" data-topic="${escapeHtml(t.id)}">
              <div class="topic-row-top">
                <span class="topic-title">${escapeHtml(t.label)}</span>
                <span class="count-tag ${barClass} tabular">${t.attempts > 0 ? `${t.accuracyPct}%` : `${t.total} preg.`}</span>
              </div>
              <div class="progress-bar" aria-hidden="true">
                <div class="progress-fill ${barClass}" style="width: ${t.attempts > 0 ? t.accuracyPct : 0}%"></div>
              </div>
              <span class="xs muted tabular">${t.answeredUnique} de ${t.total} vistas · ${t.attempts} intentos</span>
            </button>`;
          })
          .join('')}
      </div>
    </section>

    <p class="legal-mini">
      Proyecto independiente de estudio con banco propio basado en normativa vigente (RDL 6/2015, RD 1428/2003, RD 518/2026, RD 818/2009 y Reg. CE 561/2006). Sin afiliación con la Dirección General de Tráfico (DGT).
    </p>
  `;

  container.querySelectorAll('[data-license]').forEach((btn) => {
    btn.addEventListener('click', () => actions.selectLicense(btn.dataset.license));
  });

  container.querySelectorAll('[data-quick]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const n = Number(btn.dataset.quick);
      actions.setQuickCount(n);
    });
  });

  container.querySelectorAll('[data-start]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.start;
      actions.startExam({
        licenseType: lic,
        mode,
        count: mode === 'quick' ? quickCount : null,
      });
    });
  });

  container.querySelectorAll('[data-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      actions.startExam({
        licenseType: lic,
        mode: 'topic',
        topic: btn.dataset.topic,
      });
    });
  });

  return container;
}
