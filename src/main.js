import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';

import { LICENSE_META, LICENSE_ORDER } from './core/config.js';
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
import { generateExam, gradeExam } from './core/examEngine.js';
import { toIsoDay, updateQuestionStat } from './core/spacedRepetition.js';
import { syncBanksFromGitHub } from './core/syncService.js';
import { ICONS } from './ui/icons.js';
import { getTheme, setFontScale, setTheme, syncInitialNativeTheme } from './ui/theme.js';
import { formatTimer, showToast } from './ui/utils.js';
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
  guideTab: 'novedades',
  tachoInput: null,
  banks: { B: [], C: [], 'C+E': [], CAP: [] },
  manifest: null,
  statsMap: {},
  examHistory: [],
  studyStreak: { count: 0, lastDay: null },
  session: null,
  syncing: false,
  syncStatusText: '',
  installPromptEvent: null,
};

let timerInterval = null;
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

function buildShell(mainContentEl) {
  const theme = getTheme();
  const isExam = state.route === 'test' && Boolean(state.session);

  const shell = document.createDocumentFragment();
  const header = document.createElement('header');
  header.className = 'topbar';
  header.innerHTML = `
    <div class="topbar-inner">
      <button type="button" class="brand" data-nav="inicio" aria-label="ApruebApp Inicio">
        <img src="./icons/icon.svg" alt="" class="brand-mark" width="34" height="34" />
        <span class="brand-name">ApruebApp</span>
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
    if (location.hash !== `#${route}`) {
      history.pushState(null, '', `#${route}`);
    }
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  },
  async selectLicense(lic) {
    if (!LICENSE_ORDER.includes(lic)) return;
    state.activeLicense = lic;
    await setMeta('active_license', lic);
    render();
  },
  setQuickCount(n) {
    state.quickCount = n;
    render();
  },
  setGuideTab(tab) {
    state.guideTab = tab;
    render();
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
    const bank = state.banks[licenseType] || [];
    if (bank.length === 0) {
      showToast('No hay preguntas cargadas para este permiso.');
      return;
    }
    const exam = generateExam({
      questions: bank,
      licenseType,
      mode,
      topic,
      count,
      statsMap: state.statsMap,
    });
    if (exam.questions.length === 0) {
      showToast('No hay preguntas disponibles para este modo.');
      return;
    }
    state.activeLicense = licenseType;
    state.session = {
      exam,
      config: { licenseType, mode, topic, count },
      answers: {},
      flagged: {},
      currentIndex: 0,
      elapsedSeconds: 0,
      remainingSeconds: exam.durationSeconds,
      result: null,
      reviewFilter: 'all',
    };
    state.route = 'test';
    if (location.hash !== '#test') history.pushState(null, '', '#test');
    startTimerIfNeeded();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  },
  async syncUpdates() {
    if (state.syncing) return;
    state.syncing = true;
    state.syncStatusText = 'Comprobando…';
    render();
    const res = await syncBanksFromGitHub({
      onProgress: (msg) => {
        state.syncStatusText = msg;
        render();
      },
    });
    state.syncing = false;
    state.syncStatusText = res.message;
    if (res.status === 'updated' && res.downloadedBanks) {
      for (const [k, list] of Object.entries(res.downloadedBanks)) {
        state.banks[k] = list;
      }
      state.manifest = (await getManifest()) || state.manifest;
    }
    showToast(res.message);
    render();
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
    const ok = window.confirm('¿Seguro que quieres borrar todas tus estadísticas e historial de simulacros?');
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

  // Update spaced repetition stats for answered questions (and blank in blind official mode)
  const now = new Date();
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
  onFinish() {
    const s = state.session;
    if (!s) return;
    const missing = s.exam.questions.length - Object.keys(s.answers).length;
    if (missing > 0 && s.exam.blind) {
      const ok = window.confirm(
        `Te quedan ${missing} pregunta(s) sin responder. ¿Quieres corregir el simulacro igualmente?`
      );
      if (!ok) return;
    }
    finishCurrentExam();
  },
  onExit() {
    const s = state.session;
    if (s && !s.result && Object.keys(s.answers).length > 0) {
      const ok = window.confirm('¿Salir del test en curso? Las respuestas de esta sesión no se guardarán.');
      if (!ok) return;
    }
    examCallbacks.onExitConfirmed();
  },
  onExitConfirmed() {
    stopTimer();
    state.session = null;
    actions.navigate('inicio');
  },
  onRetry() {
    const cfg = state.session?.config;
    if (!cfg) return;
    actions.startExam(cfg);
  },
  onSetReviewFilter(filter) {
    if (!state.session) return;
    state.session.reviewFilter = filter;
    render();
  },
};

function render() {
  if (!appRoot) return;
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

  appRoot.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.route === 'test' && state.session && !state.session.result && btn.dataset.nav !== 'test') {
        examCallbacks.onExit();
        return;
      }
      actions.navigate(btn.dataset.nav);
    });
  });

  appRoot.querySelectorAll('[data-theme-pick]').forEach((btn) => {
    btn.addEventListener('click', () => actions.setTheme(btn.dataset.themePick));
  });
}

// Keyboard shortcuts during active exam
window.addEventListener('keydown', (e) => {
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

// Android back button bridge
window.__apruebappHandleBack = () => {
  if (state.route === 'test' && state.session) {
    if (state.session.result) examCallbacks.onExitConfirmed();
    else examCallbacks.onExit();
    return true;
  }
  if (state.route !== 'inicio') {
    actions.navigate('inicio');
    return true;
  }
  return false;
};

window.addEventListener('hashchange', () => {
  const h = location.hash.replace('#', '');
  if (h === 'inicio' || h === 'temario' || h === 'progreso' || h === 'ajustes') {
    if (state.route === 'test' && state.session && !state.session.result) return;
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

  const [{ banks, manifest }, statsMap, examHistory, activeLicense, studyStreak] =
    await Promise.all([
      initAndLoadBanks(),
      loadStatsMap(),
      loadExamHistory(),
      getMeta('active_license', 'B'),
      getMeta('study_streak', { count: 0, lastDay: null }),
    ]);

  state.banks = banks;
  state.manifest = manifest;
  state.statsMap = statsMap;
  state.examHistory = examHistory;
  state.activeLicense = LICENSE_META[activeLicense] ? activeLicense : 'B';
  state.studyStreak = studyStreak;

  render();

  // Register Service Worker on web (skip inside Android WebView asset loader)
  const isAndroidAssetHost = location.hostname === 'appassets.androidplatform.net';
  if ('serviceWorker' in navigator && !isAndroidAssetHost && !window.ApruebAppAndroid) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Non-fatal
    });
  }
}

bootstrap();
