import {
  DEFAULT_SCHEMA_VERSION,
  KOFI_URL,
  LEVEL_META,
  LICENSE_META,
  LICENSE_ORDER,
  TOPICS_BY_LICENSE,
  getRecommendedStep,
} from '../core/config.js';
import { getDueReviewQuestions } from '../core/spacedRepetition.js';
import { calculateReadiness } from '../core/readiness.js';
import { ICONS, iconFor } from './icons.js';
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
  const recommended = getRecommendedStep({ readiness, licenseType: lic });

  const dueCount = getDueReviewQuestions(questions, state.statsMap).length;
  const unseenCount = questions.filter((q) => !state.statsMap[q.id] || state.statsMap[q.id].attempts === 0).length;
  const trapCount = questions.filter((q) => q.is_trap).length;
  const updateCount = questions.filter((q) => q.is_update_2026).length;
  const signsCount = (state.signs || []).length;
  const circumference = 2 * Math.PI * 40;
  const dashOffset = circumference * (1 - readiness.score / 100);
  const quickCount = state.quickCount || 10;
  const streakDays = state.studyStreak?.count || 0;

  // Group topic definitions & live mastery stats by learning level (1 -> 4)
  const topicMetaList = TOPICS_BY_LICENSE[lic] || [];
  const statById = new Map(readiness.topicStats.map((t) => [t.id, t]));
  const levelsMap = new Map();
  for (const tm of topicMetaList) {
    const lv = tm.level || 1;
    if (!levelsMap.has(lv)) levelsMap.set(lv, []);
    levelsMap.get(lv).push({ ...tm, stat: statById.get(tm.id) });
  }
  const orderedLevels = Array.from(levelsMap.keys()).sort((a, b) => a - b);

  const container = document.createElement('div');
  container.className = 'stack-lg';

  container.innerHTML = `
    <div class="stack-sm">
      <div class="license-strip" role="tablist" aria-label="Selector de permiso">
        ${LICENSE_ORDER.map((id) => {
          const m = LICENSE_META[id];
          const active = id === lic;
          const ic = id === 'B' ? ICONS.car : id === 'C' ? ICONS.truck : id === 'C+E' ? ICONS.trailer : ICONS.graduation;
          return `<button type="button" role="tab" aria-selected="${active}" class="license-pill ${active ? 'active' : ''}" data-license="${id}">${ic}<span>${escapeHtml(m.name)}</span></button>`;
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

    <section class="next-step-card" aria-label="Siguiente paso recomendado">
      <div class="next-step-main">
        <span class="next-step-icon">${ICONS.graduation}</span>
        <div class="stack-sm" style="gap:2px;">
          <span class="xs" style="font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:0.04em;">Siguiente paso · Nivel ${recommended.level}</span>
          <strong>${escapeHtml(recommended.title)}</strong>
          <span class="xs muted">${escapeHtml(recommended.reason)}</span>
        </div>
      </div>
      <button type="button" class="btn btn-sm btn-primary" data-recommended>
        <span>${escapeHtml(recommended.cta)}</span>${ICONS.arrowRight}
      </button>
    </section>

    <section class="stack-sm" aria-label="Modos de práctica">
      <div class="section-header">
        <h2>Modos de estudio</h2>
        <span class="xs muted">Banco propio · v${escapeHtml(state.manifest?.schema_version || DEFAULT_SCHEMA_VERSION)}</span>
      </div>
      <div class="modes-grid">
        <button type="button" class="mode-card" data-open-signs ${signsCount === 0 ? 'disabled' : ''}>
          <div class="mode-head">
            <span class="mode-icon">${ICONS.sign}</span>
            <span class="count-tag accent">${signsCount} SVG</span>
          </div>
          <strong>Señales RD 465/2025</strong>
          <span class="xs muted">Catálogo oficial y test visual</span>
        </button>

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
          <span class="xs muted">Baliza V-16, RD 518/2026 y UE 2025/2205</span>
        </button>

        <button type="button" class="mode-card" data-start="unseen" ${unseenCount === 0 ? 'disabled' : ''}>
          <div class="mode-head">
            <span class="mode-icon">${ICONS.graduation}</span>
            <span class="count-tag ${unseenCount > 0 ? 'accent' : 'ok'}">${unseenCount} sin ver</span>
          </div>
          <strong>No vistas</strong>
          <span class="xs muted">Cubre el 100% del banco</span>
        </button>

        <button type="button" class="mode-card" data-start="quick_review">
          <div class="mode-head">
            <span class="mode-icon">${ICONS.bulb}</span>
            <span class="count-tag ok">Lectura fácil</span>
          </div>
          <strong>Modo Repaso</strong>
          <span class="xs muted">Respuesta correcta visible y audio TTS</span>
        </button>

        <button type="button" class="mode-card" data-start="parametric">
          <div class="mode-head">
            <span class="mode-icon">${ICONS.bolt}</span>
            <span class="count-tag accent">Ilimitado</span>
          </div>
          <strong>Práctica infinita</strong>
          <span class="xs muted">Velocidades, alcohol, puntos, ITV y carga</span>
        </button>

        <button type="button" class="mode-card" data-open-maneuvers>
          <div class="mode-head">
            <span class="mode-icon">${ICONS.car}</span>
            <span class="count-tag accent">Anexo V</span>
          </div>
          <strong>Maniobras DGT</strong>
          <span class="xs muted">Fichas visuales G, I, K, M y A–F</span>
        </button>
      </div>

      <div class="card card-tight quick-row">
        <div class="flex-row">
          <span class="mode-icon">${ICONS.bulb}</span>
          <div>
            <strong class="small">Test rápido configurable</strong>
            <div class="xs muted">Elige cuántas preguntas practicar al azar ahora.</div>
          </div>
        </div>
        <div class="flex-row">
          <div class="seg-group" role="group" aria-label="Número de preguntas">
            ${[10, 20, 30]
              .map(
                (n) =>
                  `<button type="button" class="seg-btn ${quickCount === n ? 'active' : ''}" data-quick="${n}">${n}</button>`
              )
              .join('')}
          </div>
          <button type="button" class="btn btn-sm" data-start="quick">Empezar</button>
        </div>
      </div>
    </section>

    <section class="stack-md" aria-label="Ruta por niveles de aprendizaje">
      <div class="section-header">
        <h2>Ruta de aprendizaje por niveles</h2>
        <span class="xs muted">Ordenado de básico a avanzado · feedback inmediato</span>
      </div>

      ${orderedLevels
        .map((lv) => {
          const lm = LEVEL_META[lv] || { label: `Nivel ${lv}`, desc: '' };
          const items = levelsMap.get(lv);
          return `<div class="level-group stack-sm">
            <div class="level-header">
              <span class="level-badge">N${lv}</span>
              <div>
                <h3>${escapeHtml(lm.label)}</h3>
                <p class="xs muted">${escapeHtml(lm.desc)}</p>
              </div>
            </div>
            <div class="topic-list">
              ${items
                .map((tm) => {
                  const t = tm.stat || { attempts: 0, accuracyPct: 0, answeredUnique: 0, total: 0 };
                  const barClass =
                    t.attempts === 0 ? '' : t.accuracyPct >= 88 ? 'ok' : t.accuracyPct >= 70 ? 'warn' : 'danger';
                  return `<button type="button" class="topic-row" data-topic="${escapeHtml(tm.id)}">
                    <div class="topic-row-top">
                      <span class="flex-row" style="gap:9px;min-width:0;">
                        <span class="mode-icon">${iconFor(tm.icon)}</span>
                        <span class="topic-title">${escapeHtml(tm.label)}</span>
                      </span>
                      <span class="count-tag ${barClass} tabular">${t.attempts > 0 ? `${t.accuracyPct}%` : `${t.total} preg.`}</span>
                    </div>
                    <p class="xs muted">${escapeHtml(tm.shortDesc || '')}</p>
                    <div class="progress-bar" aria-hidden="true">
                      <div class="progress-fill ${barClass}" style="width: ${t.attempts > 0 ? t.accuracyPct : 0}%"></div>
                    </div>
                    <span class="xs muted tabular">${t.answeredUnique} de ${t.total} vistas · ${t.attempts} intentos</span>
                  </button>`;
                })
                .join('')}
            </div>
          </div>`;
        })
        .join('')}
    </section>

    <div class="legal-mini" style="display:flex;flex-direction:column;gap:8px;align-items:center;">
      <p style="margin:0;">
        Proyecto independiente de estudio con banco propio basado en normativa vigente (RDL 6/2015, RD 1428/2003, RD 465/2025, RD 518/2026, RD 818/2009 y Reg. CE 561/2006). Sin afiliación con la Dirección General de Tráfico (DGT).
      </p>
      <a class="btn btn-sm" href="${KOFI_URL}" target="_blank" rel="noopener noreferrer">☕ Apoyar el desarrollo gratuito en Ko-fi</a>
    </div>
  `;

  container.querySelectorAll('[data-license]').forEach((btn) => {
    btn.addEventListener('click', () => actions.selectLicense(btn.dataset.license));
  });

  container.querySelectorAll('[data-quick]').forEach((btn) => {
    btn.addEventListener('click', () => actions.setQuickCount(Number(btn.dataset.quick)));
  });

  container.querySelector('[data-open-signs]')?.addEventListener('click', () => {
    actions.setGuideTab('senales');
    actions.navigate('temario');
  });

  container.querySelector('[data-open-maneuvers]')?.addEventListener('click', () => {
    actions.setGuideTab('maniobras');
    actions.navigate('temario');
  });

  container.querySelector('[data-recommended]')?.addEventListener('click', () => {
    if (recommended.type === 'topic') {
      actions.startExam({ licenseType: lic, mode: 'topic', topic: recommended.topicId });
    } else {
      actions.startExam({ licenseType: lic, mode: 'official' });
    }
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
