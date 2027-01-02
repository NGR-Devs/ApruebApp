import { GITHUB_REPO, getTopicLabel } from '../core/config.js';
import { enrichGlossaryTerms } from '../data/glossary.js';
import { SIGNS_SVG } from '../data/signsSvg.js';
import { ICONS } from './icons.js';
import { escapeHtml, formatTimer } from './utils.js';

function buildIssueReportUrl(q) {
  const title = encodeURIComponent(`[Pregunta ${q.id}] Errata o norma desactualizada`);
  const body = encodeURIComponent(
    `### Datos de la pregunta\n- **ID:** ${q.id}\n- **Versión:** ${q.content_version || 'desconocida'}\n- **Base legal:** ${q.law_ref || 'sin referencia'}\n\n### Enunciado\n> ${q.question_text}\n\n### ¿Qué está mal o ha cambiado?\n(Describe aquí la errata o la norma vigente)`
  );
  return `https://github.com/${GITHUB_REPO}/issues/new?title=${title}&body=${body}`;
}

function speakQuestion(q) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const opts = q.options.map((o) => `Opción ${o.key}: ${o.text}`).join('. ');
    const utter = new SpeechSynthesisUtterance(`${q.question_text}. ${opts}`);
    utter.lang = 'es-ES';
    utter.rate = 0.98;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors on restricted WebViews
  }
}

export function renderExamView(session, callbacks) {
  const { exam, answers, flagged, currentIndex, remainingSeconds, result } = session;
  const container = document.createElement('div');
  container.className = 'stack-md';

  if (result) {
    renderResultView(container, session, callbacks);
    return container;
  }

  const q = exam.questions[currentIndex];
  const selectedKey = answers[q.id] ?? null;
  const isAnswered = selectedKey !== null;
  const isCorrect = isAnswered && selectedKey === q.correct_key;
  const revealOnly = Boolean(exam.revealAnswer);
  const showInstantFeedback = revealOnly || (!exam.blind && isAnswered);
  const isFlagged = Boolean(flagged[q.id]);
  const sign = q.sign_id ? SIGNS_SVG[q.sign_id] : null;
  const signSvgPath = q.sign_svg ? `./data/${q.sign_svg}` : null;
  const answeredCount = Object.keys(answers).length;
  const urgent = exam.durationSeconds > 0 && remainingSeconds <= 180;
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  container.innerHTML = `
    <div class="exam-header">
      <div class="exam-meta">
        <button type="button" class="btn btn-sm btn-ghost" data-action="exit">${ICONS.back}<span>Salir</span></button>
        <div>
          <div class="small" style="font-weight:700;">${escapeHtml(exam.title)}</div>
          <div class="xs muted tabular">Pregunta ${currentIndex + 1} de ${exam.questions.length} · ${answeredCount} respondidas</div>
        </div>
      </div>
      <div class="flex-row">
        ${
          exam.durationSeconds > 0
            ? `<div class="timer-badge tabular ${urgent ? 'urgent' : ''}" id="exam-timer" aria-live="off">${ICONS.clock}<span>${formatTimer(remainingSeconds)}</span></div>`
            : ''
        }
        <button type="button" class="btn btn-sm ${isFlagged ? 'btn-primary' : ''}" data-action="flag" aria-pressed="${isFlagged}" title="Marcar pregunta (tecla F)">
          ${ICONS.flag}
          <span>${isFlagged ? 'Marcada' : 'Marcar'}</span>
        </button>
      </div>
    </div>

    <div class="progress-bar" aria-hidden="true">
      <div class="progress-fill" style="width:${Math.round(((currentIndex + 1) / exam.questions.length) * 100)}%"></div>
    </div>

    <article class="card question-card" aria-labelledby="q-stem">
      <div class="question-tags" style="justify-content:space-between;align-items:center;">
        <div class="flex-row" style="flex-wrap:wrap;gap:6px;">
          <span class="count-tag">${escapeHtml(getTopicLabel(exam.licenseType, q.topic))}</span>
          ${q.is_update_2026 ? `<span class="count-tag accent">${q.sign_svg ? 'RD 465/2025' : 'Novedad 2026'}</span>` : ''}
          ${!exam.blind && q.is_trap ? '<span class="count-tag warn">Pregunta trampa</span>' : ''}
          ${revealOnly ? '<span class="count-tag ok">Modo Repaso</span>' : ''}
        </div>
        <div class="flex-row" style="gap:6px;">
          ${canSpeak ? `<button type="button" class="btn btn-sm btn-ghost" data-action="speak" title="Leer pregunta en voz alta">🔊 Leer</button>` : ''}
          <a class="btn btn-sm btn-ghost" href="${escapeHtml(buildIssueReportUrl(q))}" target="_blank" rel="noopener noreferrer" title="Reportar error o norma desactualizada en GitHub">🚩 Reportar</a>
        </div>
      </div>

      <h2 id="q-stem" class="question-text">${enrichGlossaryTerms(q.question_text)}</h2>

      ${
        signSvgPath
          ? `<figure class="sign-box" style="margin:0;">
              <img src="${escapeHtml(signSvgPath)}" alt="Señal de tráfico a identificar" class="sign-img" />
            </figure>`
          : sign
            ? `<figure class="sign-box" style="margin:0;">
                ${sign.svg}
                <figcaption class="xs muted" style="text-align:center;">${escapeHtml(sign.title)} — ${escapeHtml(sign.caption)}</figcaption>
              </figure>`
            : ''
      }

      <div class="options-list" role="radiogroup" aria-label="Opciones de respuesta">
        ${q.options
          .map((opt, idx) => {
            let cls = 'option-btn';
            if (showInstantFeedback) {
              if (opt.key === q.correct_key) cls += ' correct';
              else if (opt.key === selectedKey) cls += ' wrong';
            } else if (opt.key === selectedKey) {
              cls += ' selected';
            }
            const locked = showInstantFeedback;
            return `<button type="button" class="${cls}" role="radio" aria-checked="${opt.key === selectedKey}" data-opt="${opt.key}" ${locked ? 'disabled' : ''}>
              <span class="option-key">${escapeHtml(opt.key)}</span>
              <span>${escapeHtml(opt.text)}</span>
              <span class="sr-only">(tecla ${idx + 1})</span>
            </button>`;
          })
          .join('')}
      </div>

      ${
        showInstantFeedback
          ? `<div class="feedback-panel ${revealOnly || isCorrect ? 'ok' : 'wrong'}" role="status" aria-live="polite">
              <div class="feedback-title">${revealOnly ? `Respuesta correcta: ${escapeHtml(q.correct_key)}` : isCorrect ? 'Correcto' : `Incorrecto · La respuesta correcta es ${escapeHtml(q.correct_key)}`}</div>
              ${q.plain_explanation ? `<div class="small" style="font-weight:600;margin-bottom:4px;">💡 Lectura fácil: ${escapeHtml(q.plain_explanation)}</div>` : ''}
              <p class="small">${enrichGlossaryTerms(q.explanation)}</p>
              <div class="trick-note"><strong>Regla para recordar:</strong> ${enrichGlossaryTerms(q.mnemonic_trick)}</div>
              <div class="xs muted">Base legal: ${enrichGlossaryTerms(q.law_ref)}</div>
            </div>`
          : ''
      }
    </article>

    <div class="exam-nav-bar">
      <button type="button" class="btn" data-action="prev" ${currentIndex === 0 ? 'disabled' : ''}>Anterior</button>
      <div class="flex-row">
        ${
          currentIndex < exam.questions.length - 1
            ? `<button type="button" class="btn btn-primary" data-action="next">Siguiente</button>`
            : `<button type="button" class="btn btn-primary" data-action="finish">Corregir test</button>`
        }
        ${
          currentIndex < exam.questions.length - 1 && (answeredCount === exam.questions.length || exam.blind)
            ? `<button type="button" class="btn" data-action="finish">Finalizar</button>`
            : ''
        }
      </div>
    </div>

    <section class="card card-tight stack-sm" aria-label="Mapa de preguntas">
      <div class="flex-between">
        <span class="xs muted" style="font-weight:600;">Navegación rápida</span>
        <span class="xs muted">Atajos: 1–${q.options.length} responder · ←/→ mover · F marcar · Enter avanzar</span>
      </div>
      <div class="q-grid">
        ${exam.questions
          .map((item, idx) => {
            const ans = answers[item.id];
            const classes = ['q-dot'];
            if (idx === currentIndex) classes.push('current');
            if (flagged[item.id]) classes.push('flagged');
            else if (ans !== undefined) {
              if (!exam.blind) {
                classes.push(ans === item.correct_key ? 'ok' : 'wrong');
              } else {
                classes.push('answered');
              }
            }
            return `<button type="button" class="${classes.join(' ')}" data-jump="${idx}" aria-label="Ir a pregunta ${idx + 1}">${idx + 1}</button>`;
          })
          .join('')}
      </div>
    </section>
  `;

  container.querySelectorAll('[data-opt]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onAnswer(q.id, btn.dataset.opt));
  });
  container.querySelector('[data-action="speak"]')?.addEventListener('click', () => speakQuestion(q));
  container.querySelector('[data-action="prev"]')?.addEventListener('click', callbacks.onPrev);
  container.querySelector('[data-action="next"]')?.addEventListener('click', callbacks.onNext);
  container.querySelector('[data-action="finish"]')?.addEventListener('click', callbacks.onFinish);
  container.querySelector('[data-action="flag"]')?.addEventListener('click', () => callbacks.onToggleFlag(q.id));
  container.querySelector('[data-action="exit"]')?.addEventListener('click', callbacks.onExit);
  container.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onJump(Number(btn.dataset.jump)));
  });

  return container;
}

function renderResultView(container, session, callbacks) {
  const { exam, answers, result, reviewFilter = 'all' } = session;
  const detailById = {};
  for (const d of result.details) detailById[d.questionId] = d;

  const filteredQuestions = exam.questions.filter((q) => {
    const d = detailById[q.id];
    if (reviewFilter === 'wrong') return !d.isCorrect;
    if (reviewFilter === 'correct') return d.isCorrect;
    return true;
  });

  const mainScoreLabel =
    result.scoringType === 'points'
      ? `${result.score} / ${result.total} puntos (mínimo ${result.minScore})`
      : `${result.errors} ${result.errors === 1 ? 'fallo/sin contestar' : 'fallos/sin contestar'} (máx. ${result.maxErrors})`;

  container.innerHTML = `
    <section class="result-hero ${result.passed ? 'passed' : 'failed'}" role="status">
      <div class="xs muted" style="font-weight:700;text-transform:uppercase;">${escapeHtml(result.title)}</div>
      <div class="result-verdict">${result.passed ? 'APTO' : 'NO APTO'}</div>
      <p class="small">${escapeHtml(mainScoreLabel)}</p>
      <div class="flex-row" style="margin-top:8px;">
        <button type="button" class="btn btn-primary" data-res="home">Volver a inicio</button>
        <button type="button" class="btn" data-res="retry">Nuevo intento</button>
      </div>
    </section>

    <section class="stat-strip">
      <div class="stat-cell">
        <div class="xs muted">Aciertos</div>
        <div class="stat-cell-val tabular">${result.correct}</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Fallos</div>
        <div class="stat-cell-val tabular">${result.wrong}</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Sin responder</div>
        <div class="stat-cell-val tabular">${result.unanswered}</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Tiempo</div>
        <div class="stat-cell-val tabular">${formatTimer(result.elapsedSeconds)}</div>
      </div>
    </section>

    <section class="card stack-sm">
      <h3>Desglose por bloque</h3>
      ${Object.entries(result.byTopic)
        .map(([topicId, st]) => {
          const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
          const cls = pct >= 88 ? 'ok' : pct >= 60 ? 'warn' : 'danger';
          return `<div class="stack-sm" style="gap:4px;">
            <div class="flex-between small">
              <span>${escapeHtml(getTopicLabel(exam.licenseType, topicId))}</span>
              <span class="tabular"><strong>${st.correct}/${st.total}</strong> (${pct}%)</span>
            </div>
            <div class="progress-bar"><div class="progress-fill ${cls}" style="width:${pct}%"></div></div>
          </div>`;
        })
        .join('')}
    </section>

    <section class="stack-sm">
      <div class="flex-between">
        <h2>Revisión comentada</h2>
        <div class="seg-group" role="group" aria-label="Filtrar preguntas revisadas">
          <button type="button" class="seg-btn ${reviewFilter === 'all' ? 'active' : ''}" data-filter="all">Todas (${exam.questions.length})</button>
          <button type="button" class="seg-btn ${reviewFilter === 'wrong' ? 'active' : ''}" data-filter="wrong">Falladas (${result.wrong + result.unanswered})</button>
          <button type="button" class="seg-btn ${reviewFilter === 'correct' ? 'active' : ''}" data-filter="correct">Acertadas (${result.correct})</button>
        </div>
      </div>
      ${
        filteredQuestions.length === 0
          ? `<div class="callout ok">No hay preguntas en este filtro.</div>`
          : filteredQuestions
              .map((q) => {
                const d = detailById[q.id];
                const userAns = answers[q.id];
                const sign = q.sign_id ? SIGNS_SVG[q.sign_id] : null;
                const signSvgPath = q.sign_svg ? `./data/${q.sign_svg}` : null;
                return `<article class="card stack-sm">
                  <div class="flex-between">
                    <span class="xs muted">${escapeHtml(getTopicLabel(exam.licenseType, q.topic))}</span>
                    <span class="count-tag ${d.isCorrect ? 'ok' : 'danger'}">${d.isCorrect ? 'Acertada' : d.isAnswered ? 'Fallada' : 'En blanco'}</span>
                  </div>
                  <h3 style="font-size:1rem;">${enrichGlossaryTerms(q.question_text)}</h3>
                  ${
                    signSvgPath
                      ? `<div class="sign-box"><img src="${escapeHtml(signSvgPath)}" alt="Señal ${escapeHtml(q.sign_code || '')}" class="sign-img" /></div>`
                      : sign
                        ? `<div class="sign-box">${sign.svg}</div>`
                        : ''
                  }
                  <div class="small">
                    ${userAns ? `Tu respuesta: <strong>${escapeHtml(userAns)}</strong> · ` : 'Sin responder · '}Correcta: <strong>${escapeHtml(q.correct_key)} — ${escapeHtml(q.options.find((o) => o.key === q.correct_key)?.text || '')}</strong>
                  </div>
                  ${q.plain_explanation ? `<div class="xs" style="font-weight:600;">💡 Lectura fácil: ${escapeHtml(q.plain_explanation)}</div>` : ''}
                  <p class="small muted">${enrichGlossaryTerms(q.explanation)}</p>
                  <div class="flex-between" style="flex-wrap:wrap;gap:6px;">
                    <div class="xs"><strong>Regla:</strong> ${enrichGlossaryTerms(q.mnemonic_trick)} · <span class="muted">${enrichGlossaryTerms(q.law_ref)}</span></div>
                    <a class="xs" href="${escapeHtml(buildIssueReportUrl(q))}" target="_blank" rel="noopener noreferrer">🚩 Reportar error</a>
                  </div>
                </article>`;
              })
              .join('')
      }
    </section>
  `;

  container.querySelector('[data-res="home"]')?.addEventListener('click', callbacks.onExitConfirmed);
  container.querySelector('[data-res="retry"]')?.addEventListener('click', callbacks.onRetry);
  container.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onSetReviewFilter(btn.dataset.filter));
  });
}
