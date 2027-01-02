import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';

import { APP_VERSION, LICENSE_META, LICENSE_ORDER } from './core/config.js';
import {
  exportProgress,
  getManifest,
  getMeta,
  importProgress,
  initAndLoadBanks,
  loadExamHistory,
  loadStatsMap,
  resetUserProgress,
  saveExamResult,
  saveQuestionStatsBatch,
  setMeta,
  updateStudyStreakValue,
} from './core/storage.js';
import { generateExam, generateSignsQuiz, gradeExam } from './core/examEngine.js';
import { generateParametricExam } from './core/parametricQuiz.js';
import { toIsoDay, updateQuestionStat } from './core/spacedRepetition.js';
import { syncBanksFromGitHub } from './core/syncService.js';
import { ICONS } from './ui/icons.js';
import { getTheme, setFontScale, setTheme, syncInitialNativeTheme } from './ui/theme.js';
import { formatTimer, showToast } from './ui/utils.js';
import { closeActiveModal, hasOpenModal, showConfirmModal, showTermModal } from './ui/modal.js';
import { renderHomeView } from './ui/homeView.js';
import { renderExamView } from './ui/examView.js';
import { renderGuidesView } from './ui/guidesView.js';
import { renderProgressView } from './ui/progressView.js';
import { renderSettingsView } from './ui/settingsView.js';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio', icon: ICONS.home },
  { id: 'temario', label: 'Temario', icon: ICONS.book },
  { id: 'progreso', label: 'Progreso', icon: ICONS.chart },
  { id: 'ajustes', label: 'Ajustes', icon: ICONS.settings },
];

const state = {
  route: 'inicio',
  activeLicense: 'B',
  quickCount: 10,
  guideTab: 'bases',
  glossaryQuery: '',
  signs: [],
  signsCategory: 'all',
  signsOnly2025: false,
  signsQuery: '',
  tachoInput: null,
  banks: { B: [], C: [], 'C+E': [], CAP: [] },
  manifest: null,
  statsMap: {},
  examHistory: [],
  studyStreak: { count: 0, lastDay: null },
  session: null,
  syncing: false,
  syncStatusText: '',
  availableAppUpdate: null,
  apkUpdateState: null,
  installPromptEvent: null,
};

function getInstalledAppVersion() {
  try {
    const nativeVer = window.ApruebAppAndroid?.getAppVersionName?.();
    if (typeof nativeVer === 'string' && nativeVer.trim()) return nativeVer.trim();
  } catch {
    // Fallback to bundled APP_VERSION
  }
  return APP_VERSION;
}

let timerInterval = null;
let ignoreNextHashChange = false;
const appRoot = document.getElementById('app');

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function startTimerIfNeeded() {
  stopTimer();
  const s = state.session;
  if (!s || s.result || !s.exam.durationSeconds) return;
  timerInterval = setInterval(() => {
    if (!state.session || state.session.result) {
      stopTimer();
      return;
    }
    state.session.elapsedSeconds += 1;
    state.session.remainingSeconds = Math.max(
      0,
      state.session.exam.durationSeconds - state.session.elapsedSeconds
    );
    const el = document.getElementById('exam-timer');
    if (el) {
      const span = el.querySelector('span');
      if (span) span.textContent = formatTimer(state.session.remainingSeconds);
      el.classList.toggle('urgent', state.session.remainingSeconds <= 180);
    }
    if (state.session.remainingSeconds === 0) {
      stopTimer();
      showToast('Tiempo finalizado. Corrigiendo tu simulacro…');
      finishCurrentExam();
    }
  }, 1000);
}

function setHashQuietly(hash) {
  const target = hash.startsWith('#') ? hash : `#${hash}`;
  if (location.hash === target) return;
  ignoreNextHashChange = true;
  history.pushState(null, '', target);
  setTimeout(() => {
    ignoreNextHashChange = false;
  }, 0);
}

function replaceHashQuietly(hash) {
  const target = hash.startsWith('#') ? hash : `#${hash}`;
  if (location.hash === target) return;
  ignoreNextHashChange = true;
  history.replaceState(null, '', target);
  setTimeout(() => {
    ignoreNextHashChange = false;
  }, 0);
}

// Preserves horizontal scroll position of tab strips across full re-renders
// and centers the active tab button smoothly inside its strip.
function captureHorizontalScrolls() {
  const map = {};
  const selectors = ['#guide-tabs', '.signs-cat-tabs', '.license-strip'];
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el) map[sel] = el.scrollLeft;
  }
  return map;
}

function restoreHorizontalScrolls(saved, ensureActiveVisible = false) {
  for (const [sel, left] of Object.entries(saved)) {
    const el = document.querySelector(sel);
    if (!el) continue;
    el.scrollLeft = left;
    if (ensureActiveVisible && el.scrollWidth > el.clientWidth) {
      const activeBtn = el.querySelector('.active');
      if (activeBtn) {
        const targetLeft =
          activeBtn.offsetLeft - el.clientWidth / 2 + activeBtn.offsetWidth / 2;
        el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    }
  }
}

async function requestExitExam(targetRoute = 'inicio') {
  const s = state.session;
  if (!s || s.result) {
    stopTimer();
    state.session = null;
    actions.navigate(targetRoute);
    return true;
  }
  const answered = Object.keys(s.answers).length;
  if (answered === 0) {
    stopTimer();
    state.session = null;
    showToast('Has salido de la prueba.');
    actions.navigate(targetRoute);
    return true;
  }
  const confirmed = await showConfirmModal({
    title: '¿Salir de la prueba en curso?',
    message: `Perderás el progreso de este intento (${answered} ${answered === 1 ? 'respuesta' : 'respuestas'} sin corregir).`,
    confirmText: 'Salir y descartar',
    cancelText: 'Seguir en la prueba',
    danger: true,
  });
  if (!confirmed) return false;
  stopTimer();
  state.session = null;
  showToast('Prueba descartada.');
  actions.navigate(targetRoute);
  return true;
}

function buildShell(mainContentEl) {
  const theme = getTheme();
  const isExam = state.route === 'test' && Boolean(state.session);

  const shell = document.createDocumentFragment();
  const header = document.createElement('header');
  header.className = 'topbar';
  header.innerHTML = `
    <div class="topbar-inner">
      <button type="button" class="brand" data-nav="inicio" aria-label="ApruebApp por Irving Ngr — Inicio">
        <img src="./icons/icon.svg" alt="" class="brand-mark" width="34" height="34" />
        <span class="brand-text">
          <span class="brand-name">ApruebApp</span>
          <span class="brand-author">Irving Ngr</span>
        </span>
      </button>

      <nav class="desktop-nav" aria-label="Navegación principal">
        ${NAV_ITEMS.map(
          (item) => `<button type="button" class="nav-link ${state.route === item.id ? 'active' : ''}" data-nav="${item.id}" ${state.route === item.id ? 'aria-current="page"' : ''}>
            ${item.icon}<span>${item.label}</span>
          </button>`
        ).join('')}
      </nav>

      <div class="topbar-actions">
        <div class="theme-switch" role="group" aria-label="Cambiar modo de color">
          <button type="button" class="theme-btn ${theme === 'light' ? 'active' : ''}" data-theme-pick="light" aria-label="Modo claro" aria-pressed="${theme === 'light'}" title="Claro">
            ${ICONS.sun}<span class="label">Claro</span>
          </button>
          <button type="button" class="theme-btn ${theme === 'dark' ? 'active' : ''}" data-theme-pick="dark" aria-label="Modo oscuro" aria-pressed="${theme === 'dark'}" title="Oscuro">
            ${ICONS.moon}<span class="label">Oscuro</span>
          </button>
          <button type="button" class="theme-btn ${theme === 'night' ? 'active' : ''}" data-theme-pick="night" aria-label="Modo noche" aria-pressed="${theme === 'night'}" title="Noche (sin luz azul)">
            ${ICONS.lamp}<span class="label">Noche</span>
          </button>
          <button type="button" class="theme-btn ${theme === 'oled' ? 'active' : ''}" data-theme-pick="oled" aria-label="Modo negro puro OLED" aria-pressed="${theme === 'oled'}" title="Negro puro (OLED)">
            ${ICONS.oled}<span class="label">Negro</span>
          </button>
        </div>
      </div>
    </div>
  `;

  const main = document.createElement('main');
  main.id = 'main-content';
  main.className = `main-content ${isExam ? 'exam-mode' : ''}`;
  main.appendChild(mainContentEl);

  shell.appendChild(header);
  shell.appendChild(main);

  if (!isExam) {
    const bottom = document.createElement('nav');
    bottom.className = 'bottom-nav';
    bottom.setAttribute('aria-label', 'Navegación móvil');
    bottom.innerHTML = NAV_ITEMS.map(
      (item) => `<button type="button" class="bottom-nav-btn ${state.route === item.id ? 'active' : ''}" data-nav="${item.id}" ${state.route === item.id ? 'aria-current="page"' : ''}>
        ${item.icon}<span>${item.label}</span>
      </button>`
    ).join('');
    shell.appendChild(bottom);
  }

  return shell;
}

const actions = {
  navigate(route) {
    if (route !== 'test') stopTimer();
    state.route = route;
    setHashQuietly(route);
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  },
  async selectLicense(lic) {
    if (!LICENSE_ORDER.includes(lic)) return;
    state.activeLicense = lic;
    await setMeta('active_license', lic);
    render({ centerTabs: true });
  },
  setQuickCount(n) {
    state.quickCount = n;
    render();
  },
  setGuideTab(tab) {
    state.guideTab = tab;
    render({ centerTabs: true });
  },
  setGlossaryQuery(q, opts = {}) {
    state.glossaryQuery = q;
    if (!opts.silent) {
      render({ focusId: 'glossary-search' });
    }
  },
  setSignsFilter({ category, only2025, query }) {
    if (category !== undefined) state.signsCategory = category;
    if (only2025 !== undefined) state.signsOnly2025 = only2025;
    if (query !== undefined) state.signsQuery = query;
    render({
      centerTabs: category !== undefined,
      focusId: query !== undefined ? 'signs-search' : null,
    });
  },
  setTachoInput(next) {
    state.tachoInput = next;
    render();
  },
  setTheme(next) {
    setTheme(next);
    render();
  },
  setFontScale(next) {
    setFontScale(next);
    render();
  },
  startExam({ licenseType, mode, topic = null, count = null }) {
    let exam;
    if (mode === 'parametric') {
      exam = generateParametricExam({ licenseType, count: count || 15 });
    } else {
      const bank = state.banks[licenseType] || [];
      if (bank.length === 0) {
        showToast('No hay preguntas cargadas para este permiso.');
        return;
      }
      exam = generateExam({
        questions: bank,
        licenseType,
        mode,
        topic,
        count,
        statsMap: state.statsMap,
      });
    }
    if (exam.questions.length === 0) {
      showToast('No hay preguntas disponibles para este modo.');
      return;
    }
    state.activeLicense = licenseType;
    state.session = {
      exam,
      config: { type: 'exam', licenseType, mode, topic, count },
      answers: {},
      flagged: {},
      currentIndex: 0,
      elapsedSeconds: 0,
      remainingSeconds: exam.durationSeconds,
      result: null,
      reviewFilter: 'all',
    };
    state.route = 'test';
    setHashQuietly('test');
    startTimerIfNeeded();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  },
  startSignsQuiz({ category = 'all', only2025 = false, count = 15 }) {
    if (!state.signs || state.signs.length < 3) {
      showToast('Catálogo de señales no disponible.');
      return;
    }
    const exam = generateSignsQuiz({ signs: state.signs, category, only2025, count });
    if (exam.questions.length === 0) {
      showToast('No hay señales para este filtro.');
      return;
    }
    state.session = {
      exam,
      config: { type: 'signs', category, only2025, count },
      answers: {},
      flagged: {},
      currentIndex: 0,
      elapsedSeconds: 0,
      remainingSeconds: 0,
      result: null,
      reviewFilter: 'all',
    };
    state.route = 'test';
    setHashQuietly('test');
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  },
  async syncUpdates() {
    if (state.syncing) return;
    state.syncing = true;
    state.syncStatusText = 'Comprobando…';
    render();
    try {
      const prevVersion = state.availableAppUpdate?.version || null;
      const res = await syncBanksFromGitHub({
        currentAppVersion: getInstalledAppVersion(),
        onProgress: (msg) => {
          state.syncStatusText = msg;
          render();
        },
      });
      state.syncStatusText = res.message;
      state.availableAppUpdate = res.appUpdate?.available ? res.appUpdate : null;
      if (!state.availableAppUpdate || state.availableAppUpdate.version !== prevVersion) {
        state.apkUpdateState = null;
      }
      if (res.status === 'updated' && res.downloadedBanks) {
        for (const [k, list] of Object.entries(res.downloadedBanks)) {
          state.banks[k] = list;
        }
        state.manifest = (await getManifest()) || state.manifest;
      }
      showToast(res.message);
    } catch (err) {
      const msg = `Error al comprobar actualizaciones: ${err?.message || 'fallo de red o bloqueo CORS en WebView'}.`;
      state.syncStatusText = msg;
      showToast(msg);
    } finally {
      state.syncing = false;
      render();
    }
  },
  startApkUpdate() {
    const upd = state.availableAppUpdate;
    if (!upd?.available) return;
    if (
      !window.ApruebAppAndroid ||
      typeof window.ApruebAppAndroid.startApkUpdate !== 'function'
    ) {
      window.open(upd.apkUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    state.apkUpdateState = {
      stage: 'starting',
      version: upd.version,
      progress: 0,
      downloadedBytes: 0,
      totalBytes: upd.bytes || 0,
      message: `Preparando descarga de ApruebApp v${upd.version}…`,
    };
    render();
    try {
      window.ApruebAppAndroid.startApkUpdate(upd.apkUrl, upd.sha256 || '', upd.version);
    } catch (err) {
      state.apkUpdateState = {
        stage: 'error',
        version: upd.version,
        progress: -1,
        message: `No se pudo iniciar la actualización nativa: ${err?.message || 'error interno'}.`,
      };
      render();
      showToast(state.apkUpdateState.message);
    }
  },
  cancelApkUpdate() {
    try {
      window.ApruebAppAndroid?.cancelApkUpdate?.();
    } catch {
      // Ignore bridge cancellation errors
    }
  },
  async exportData() {
    const payload = await exportProgress();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apruebapp-progreso-${toIsoDay()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Respaldo JSON descargado.');
  },
  async importData(file) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await importProgress(parsed);
      state.statsMap = await loadStatsMap();
      state.examHistory = await loadExamHistory();
      state.studyStreak = await getMeta('study_streak', { count: 0, lastDay: null });
      showToast('Progreso importado correctamente.');
      render();
    } catch (err) {
      showToast(err?.message || 'Error al importar el archivo JSON.');
    }
  },
  async installPwa() {
    const ev = state.installPromptEvent;
    if (!ev) return;
    ev.prompt();
    await ev.userChoice;
    state.installPromptEvent = null;
    render();
  },
  async resetProgress() {
    const ok = await showConfirmModal({
      title: '¿Borrar todo el progreso?',
      message: 'Se eliminarán tus estadísticas de aciertos, repetición espaciada e historial de simulacros guardados en este dispositivo.',
      confirmText: 'Borrar todo',
      cancelText: 'Cancelar',
      danger: true,
    });
    if (!ok) return;
    await resetUserProgress();
    state.statsMap = {};
    state.examHistory = [];
    state.studyStreak = { count: 0, lastDay: null };
    showToast('Progreso reiniciado.');
    render();
  },
};

async function finishCurrentExam() {
  const s = state.session;
  if (!s || s.result) return;
  stopTimer();
  const res = gradeExam({
    exam: s.exam,
    answers: s.answers,
    elapsedSeconds: s.elapsedSeconds || Math.max(1, s.exam.durationSeconds - s.remainingSeconds),
  });
  s.result = res;

  const now = new Date();
  if (!s.exam.skipGlobalStats) {
    const updatedBatch = [];
    for (const d of res.details) {
      if (!d.isAnswered && !s.exam.blind) continue;
      const prev = state.statsMap[d.questionId];
      const next = updateQuestionStat(prev, d.questionId, d.isCorrect, now);
      state.statsMap[d.questionId] = next;
      updatedBatch.push(next);
    }
    if (updatedBatch.length > 0) {
      await saveQuestionStatsBatch(updatedBatch);
    }
    await saveExamResult(res);
    state.examHistory = [res, ...state.examHistory];
  }

  const today = toIsoDay(now);
  const nextStreak = updateStudyStreakValue(state.studyStreak, today);
  state.studyStreak = nextStreak;
  await setMeta('study_streak', nextStreak);

  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

const examCallbacks = {
  onAnswer(questionId, key) {
    const s = state.session;
    if (!s || s.result) return;
    if (!s.exam.blind && s.answers[questionId] !== undefined) return;
    s.answers[questionId] = key;
    render();
  },
  onPrev() {
    if (!state.session || state.session.currentIndex <= 0) return;
    state.session.currentIndex -= 1;
    render();
  },
  onNext() {
    if (!state.session) return;
    if (state.session.currentIndex < state.session.exam.questions.length - 1) {
      state.session.currentIndex += 1;
      render();
    }
  },
  onJump(idx) {
    if (!state.session) return;
    state.session.currentIndex = Math.max(0, Math.min(state.session.exam.questions.length - 1, idx));
    render();
  },
  onToggleFlag(questionId) {
    if (!state.session) return;
    state.session.flagged[questionId] = !state.session.flagged[questionId];
    render();
  },
  async onFinish() {
    const s = state.session;
    if (!s) return;
    const missing = s.exam.questions.length - Object.keys(s.answers).length;
    if (missing > 0 && s.exam.blind) {
      const ok = await showConfirmModal({
        title: '¿Finalizar con preguntas sin responder?',
        message: `Te quedan ${missing} pregunta(s) en blanco. En modo simulacro cuentan como fallo al corregir.`,
        confirmText: 'Corregir ahora',
        cancelText: 'Volver a revisar',
      });
      if (!ok) return;
    }
    finishCurrentExam();
  },
  onExit() {
    requestExitExam('inicio');
  },
  onExitConfirmed() {
    stopTimer();
    state.session = null;
    actions.navigate('inicio');
  },
  onRetry() {
    const cfg = state.session?.config;
    if (!cfg) return;
    if (cfg.type === 'signs') actions.startSignsQuiz(cfg);
    else actions.startExam(cfg);
  },
  onSetReviewFilter(filter) {
    if (!state.session) return;
    state.session.reviewFilter = filter;
    render();
  },
};

function render(opts = {}) {
  if (!appRoot) return;
  const savedScrolls = captureHorizontalScrolls();

  let view;
  if (state.route === 'test' && state.session) {
    view = renderExamView(state.session, examCallbacks);
  } else if (state.route === 'temario') {
    view = renderGuidesView(state, actions);
  } else if (state.route === 'progreso') {
    view = renderProgressView(state, actions);
  } else if (state.route === 'ajustes') {
    view = renderSettingsView(state, actions);
  } else {
    state.route = 'inicio';
    view = renderHomeView(state, actions);
  }

  appRoot.innerHTML = '';
  appRoot.appendChild(buildShell(view));

  // Restore scroll positions of horizontal tab strips and optionally center active tab
  restoreHorizontalScrolls(savedScrolls, Boolean(opts.centerTabs));

  if (opts.focusId) {
    const f = document.getElementById(opts.focusId);
    if (f) {
      f.focus();
      const len = f.value?.length || 0;
      try {
        f.setSelectionRange(len, len);
      } catch {
        // ignore non-text inputs
      }
    }
  }

  appRoot.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.nav;
      if (state.route === 'test' && state.session && !state.session.result && target !== 'test') {
        requestExitExam(target);
        return;
      }
      if (state.route === 'test' && state.session?.result) {
        stopTimer();
        state.session = null;
      }
      actions.navigate(target);
    });
  });

  appRoot.querySelectorAll('[data-theme-pick]').forEach((btn) => {
    btn.addEventListener('click', () => actions.setTheme(btn.dataset.themePick));
  });
}

// Global delegated click listener for glossary acronym buttons everywhere
document.addEventListener('click', (e) => {
  const termBtn = e.target.closest?.('[data-term]');
  if (!termBtn) return;
  e.preventDefault();
  e.stopPropagation();
  showTermModal(termBtn.dataset.term);
});

// Translate vertical mouse wheel to horizontal scroll inside overflowed tab strips on desktop
document.addEventListener(
  'wheel',
  (e) => {
    const scroller = e.target.closest?.('.tabs, .license-strip');
    if (!scroller) return;
    if (scroller.scrollWidth <= scroller.clientWidth) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    scroller.scrollLeft += e.deltaY;
    e.preventDefault();
  },
  { passive: false }
);

// Keyboard shortcuts during active exam
window.addEventListener('keydown', (e) => {
  if (hasOpenModal()) return;
  const s = state.session;
  if (state.route !== 'test' || !s || s.result) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  const q = s.exam.questions[s.currentIndex];
  if (!q) return;

  if (['1', '2', '3', '4'].includes(e.key)) {
    const opt = q.options[Number(e.key) - 1];
    if (opt) examCallbacks.onAnswer(q.id, opt.key);
  } else if (e.key === 'ArrowRight') {
    examCallbacks.onNext();
  } else if (e.key === 'ArrowLeft') {
    examCallbacks.onPrev();
  } else if (e.key.toLowerCase() === 'f') {
    examCallbacks.onToggleFlag(q.id);
  } else if (e.key === 'Enter') {
    if (s.currentIndex < s.exam.questions.length - 1) examCallbacks.onNext();
    else examCallbacks.onFinish();
  }
});

// Android hardware/gesture back button bridge
window.__apruebappHandleBack = () => {
  if (hasOpenModal()) {
    closeActiveModal();
    return true;
  }
  if (state.route === 'test' && state.session) {
    if (state.session.result) examCallbacks.onExitConfirmed();
    else requestExitExam('inicio');
    return true;
  }
  if (state.route !== 'inicio') {
    actions.navigate('inicio');
    return true;
  }
  return false;
};

// Native Android APK self-updater event bridge
window.__apruebappUpdateEvent = (ev) => {
  if (!ev || typeof ev !== 'object') return;
  state.apkUpdateState = ev;
  if (ev.stage === 'downloading') {
    const fillEl = document.getElementById('apk-update-progress-fill');
    const statusEl = document.getElementById('apk-update-status');
    if (fillEl && statusEl) {
      if (typeof ev.progress === 'number' && ev.progress >= 0) {
        fillEl.classList.remove('indeterminate');
        fillEl.style.width = `${Math.min(100, Math.max(0, ev.progress))}%`;
        fillEl.parentElement?.setAttribute('aria-valuenow', String(Math.min(100, Math.max(0, ev.progress))));
      } else {
        fillEl.classList.add('indeterminate');
        fillEl.style.width = '40%';
        fillEl.parentElement?.removeAttribute('aria-valuenow');
      }
      statusEl.textContent = ev.message || 'Descargando actualización…';
      return;
    }
  }
  render();
  if (
    ev.message &&
    [
      'permission_required',
      'permission_denied',
      'installing',
      'signature_mismatch',
      'cancelled',
      'error',
    ].includes(ev.stage)
  ) {
    showToast(ev.message);
  }
};

// Browser Back / Forward handling (fixes getting trapped inside an active exam)
window.addEventListener('hashchange', () => {
  if (ignoreNextHashChange) return;
  const h = location.hash.replace('#', '') || 'inicio';
  if (state.route === 'test' && state.session && !state.session.result && h !== 'test') {
    // Keep URL on #test while user decides via confirmation modal
    replaceHashQuietly('test');
    requestExitExam(['inicio', 'temario', 'progreso', 'ajustes'].includes(h) ? h : 'inicio');
    return;
  }
  if (['inicio', 'temario', 'progreso', 'ajustes'].includes(h)) {
    if (state.route === 'test' && state.session?.result) {
      stopTimer();
      state.session = null;
    }
    state.route = h;
    render();
  }
});

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.installPromptEvent = e;
  if (state.route === 'ajustes') render();
});

async function bootstrap() {
  syncInitialNativeTheme();

  const initialHash = location.hash.replace('#', '');
  if (['inicio', 'temario', 'progreso', 'ajustes'].includes(initialHash)) {
    state.route = initialHash;
  }

  const [{ banks, manifest }, statsMap, examHistory, activeLicense, studyStreak, signs] =
    await Promise.all([
      initAndLoadBanks(),
      loadStatsMap(),
      loadExamHistory(),
      getMeta('active_license', 'B'),
      getMeta('study_streak', { count: 0, lastDay: null }),
      fetch('./data/senales_espana_2025.json')
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
    ]);

  state.banks = banks;
  state.manifest = manifest;
  state.statsMap = statsMap;
  state.examHistory = examHistory;
  state.activeLicense = LICENSE_META[activeLicense] ? activeLicense : 'B';
  state.studyStreak = studyStreak;
  state.signs = Array.isArray(signs) ? signs : [];

  render({ centerTabs: true });

  // Register Service Worker on web (skip inside Android WebView asset loader)
  const isAndroidAssetHost = location.hostname === 'appassets.androidplatform.net';
  if ('serviceWorker' in navigator && !isAndroidAssetHost && !window.ApruebAppAndroid) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Non-fatal
    });
  }
}

bootstrap();
