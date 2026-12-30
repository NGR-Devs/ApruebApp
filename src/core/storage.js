import { DEFAULT_SCHEMA_VERSION, LICENSE_META, LICENSE_ORDER } from './config.js';

const DB_NAME = 'apruebapp_db';
const DB_VERSION = 1;

const memoryStore = {
  banks: new Map(),
  question_stats: new Map(),
  exam_history: new Map(),
  meta: new Map(),
};

let dbPromise = null;

function hasIndexedDb() {
  return typeof indexedDB !== 'undefined' && indexedDB !== null;
}

function openDb() {
  if (!hasIndexedDb()) return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('banks')) db.createObjectStore('banks', { keyPath: 'licenseType' });
        if (!db.objectStoreNames.contains('question_stats'))
          db.createObjectStore('question_stats', { keyPath: 'question_id' });
        if (!db.objectStoreNames.contains('exam_history'))
          db.createObjectStore('exam_history', { keyPath: 'examId' });
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'key' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

async function idbGet(storeName, key) {
  const db = await openDb();
  if (!db) return memoryStore[storeName].get(key) ?? null;
  return new Promise((resolve) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).get(key);
    req.onsuccess = () => resolve(req.result ?? null);
    req.onerror = () => resolve(null);
  });
}

async function idbGetAll(storeName) {
  const db = await openDb();
  if (!db) return Array.from(memoryStore[storeName].values());
  return new Promise((resolve) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).getAll();
    req.onsuccess = () => resolve(req.result ?? []);
    req.onerror = () => resolve([]);
  });
}

async function idbPut(storeName, value) {
  const db = await openDb();
  if (!db) {
    const keyField =
      storeName === 'banks'
        ? 'licenseType'
        : storeName === 'question_stats'
          ? 'question_id'
          : storeName === 'exam_history'
            ? 'examId'
            : 'key';
    memoryStore[storeName].set(value[keyField], value);
    return;
  }
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbClear(storeName) {
  const db = await openDb();
  if (!db) {
    memoryStore[storeName].clear();
    return;
  }
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function compareVersions(a = '0.0.0', b = '0.0.0') {
  const pa = String(a).split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b).split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const va = pa[i] || 0;
    const vb = pb[i] || 0;
    if (va !== vb) return va - vb;
  }
  return 0;
}

export { compareVersions };

/**
 * Loads bundled manifest & question banks from `./data/` into IndexedDB when
 * local storage is empty or the bundled schema version is newer than stored.
 */
export async function initAndLoadBanks(fetchFn = fetch) {
  let bundledManifest = null;
  try {
    const res = await fetchFn('./data/manifest.json', { cache: 'no-cache' });
    if (res.ok) bundledManifest = await res.json();
  } catch {
    // Offline without cache: rely on IndexedDB
  }

  const storedManifestRec = await idbGet('meta', 'manifest');
  const storedManifest = storedManifestRec?.value || null;
  const shouldSeedAll =
    !storedManifest ||
    (bundledManifest &&
      compareVersions(bundledManifest.schema_version, storedManifest.schema_version) > 0);

  const banks = {};
  for (const lic of LICENSE_ORDER) {
    let rec = await idbGet('banks', lic);
    if (!rec || shouldSeedAll) {
      try {
        const res = await fetchFn(`./data/${LICENSE_META[lic].file}`, { cache: 'no-cache' });
        if (res.ok) {
          const questions = await res.json();
          const sha256 = bundledManifest?.assets?.[lic]?.sha256 || '';
          rec = {
            licenseType: lic,
            questions,
            sha256,
            schema_version: bundledManifest?.schema_version || DEFAULT_SCHEMA_VERSION,
            updatedAt: new Date().toISOString(),
          };
          await idbPut('banks', rec);
        }
      } catch {
        // Keep existing stored bank if network unavailable
      }
    }
    banks[lic] = rec?.questions || [];
  }

  if (bundledManifest && shouldSeedAll) {
    await idbPut('meta', { key: 'manifest', value: bundledManifest });
  }

  const finalManifest =
    (await idbGet('meta', 'manifest'))?.value ||
    bundledManifest || { schema_version: DEFAULT_SCHEMA_VERSION, assets: {} };

  return { banks, manifest: finalManifest };
}

export async function saveBank(licenseType, questions, sha256, schemaVersion) {
  await idbPut('banks', {
    licenseType,
    questions,
    sha256,
    schema_version: schemaVersion,
    updatedAt: new Date().toISOString(),
  });
}

export async function saveManifest(manifest) {
  await idbPut('meta', { key: 'manifest', value: manifest });
}

export async function getManifest() {
  const rec = await idbGet('meta', 'manifest');
  return rec?.value || null;
}

export async function loadStatsMap() {
  const all = await idbGetAll('question_stats');
  const map = {};
  for (const item of all) map[item.question_id] = item;
  return map;
}

export async function saveQuestionStatsBatch(statsArray) {
  for (const st of statsArray) {
    await idbPut('question_stats', st);
  }
}

export async function loadExamHistory() {
  const all = await idbGetAll('exam_history');
  return all.sort((a, b) => (b.finishedAt || '').localeCompare(a.finishedAt || ''));
}

export async function saveExamResult(result) {
  await idbPut('exam_history', result);
}

export async function getMeta(key, fallback = null) {
  const rec = await idbGet('meta', key);
  return rec ? rec.value : fallback;
}

export async function setMeta(key, value) {
  await idbPut('meta', { key, value });
}

export async function resetUserProgress() {
  await idbClear('question_stats');
  await idbClear('exam_history');
  await idbPut('meta', { key: 'study_streak', value: { count: 0, lastDay: null } });
}

export async function exportProgress() {
  const [stats, history, manifest, studyStreak] = await Promise.all([
    idbGetAll('question_stats'),
    idbGetAll('exam_history'),
    getManifest(),
    getMeta('study_streak', { count: 0, lastDay: null }),
  ]);
  return {
    app: 'ApruebApp',
    exported_at: new Date().toISOString(),
    schema_version: manifest?.schema_version || DEFAULT_SCHEMA_VERSION,
    study_streak: studyStreak,
    question_stats: stats,
    exam_history: history,
  };
}

export async function importProgress(payload) {
  if (!payload || payload.app !== 'ApruebApp' || !Array.isArray(payload.question_stats)) {
    throw new Error('El archivo no tiene un formato válido de respaldo de ApruebApp.');
  }
  await idbClear('question_stats');
  await idbClear('exam_history');

  for (const st of payload.question_stats) {
    if (st && st.question_id) await idbPut('question_stats', st);
  }
  if (Array.isArray(payload.exam_history)) {
    for (const ex of payload.exam_history) {
      if (ex && ex.examId) await idbPut('exam_history', ex);
    }
  }
  if (payload.study_streak) {
    await setMeta('study_streak', payload.study_streak);
  }
}

export function updateStudyStreakValue(prev, todayIso) {
  const current = prev || { count: 0, lastDay: null };
  if (current.lastDay === todayIso) return current;
  if (current.lastDay) {
    const prevDate = new Date(`${current.lastDay}T00:00:00Z`);
    const curDate = new Date(`${todayIso}T00:00:00Z`);
    const diffDays = Math.round((curDate - prevDate) / 86400000);
    if (diffDays === 1) {
      return { count: current.count + 1, lastDay: todayIso };
    }
  }
  return { count: 1, lastDay: todayIso };
}
