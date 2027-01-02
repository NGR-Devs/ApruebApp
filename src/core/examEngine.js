import { LICENSE_META, TOPICS_BY_LICENSE } from './config.js';
import { getDueReviewQuestions } from './spacedRepetition.js';

/**
 * Deterministic-friendly Fisher-Yates shuffle.
 * @template T
 * @param {T[]} arr
 * @param {() => number} rng
 * @returns {T[]}
 */
export function shuffle(arr, rng = Math.random) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Shuffles option texts while keeping display keys A, B, C(, D) sequential.
 * Preserves the correct answer mapping transparently.
 */
function prepareQuestionInstance(question, rng) {
  const keys = question.options.map((o) => o.key);
  const shuffledOpts = shuffle(question.options, rng);
  let newCorrectKey = question.correct_key;
  const options = shuffledOpts.map((opt, idx) => {
    const key = keys[idx];
    if (opt.key === question.correct_key) {
      newCorrectKey = key;
    }
    return { key, text: opt.text, originalKey: opt.key };
  });
  return {
    ...question,
    options,
    correct_key: newCorrectKey,
  };
}

/**
 * Stratified sampling helper for official exams.
 */
function sampleStratified(pool, topics, targetCount, { minTraps = 0 } = {}, rng) {
  const byTopic = new Map();
  for (const t of topics) byTopic.set(t.id, []);
  for (const q of pool) {
    if (!byTopic.has(q.topic)) byTopic.set(q.topic, []);
    byTopic.get(q.topic).push(q);
  }
  for (const [k, list] of byTopic.entries()) {
    byTopic.set(k, shuffle(list, rng));
  }

  const chosen = [];
  const chosenIds = new Set();

  // Compute integer quotas summing near targetCount
  const quotas = topics.map((t) => ({
    id: t.id,
    exact: (t.weight || 1 / topics.length) * targetCount,
  }));
  let allocated = 0;
  const counts = quotas.map((q) => {
    const base = Math.floor(q.exact);
    allocated += base;
    return { id: q.id, count: base, rem: q.exact - base };
  });
  counts.sort((a, b) => b.rem - a.rem);
  for (let i = 0; allocated < targetCount && i < counts.length; i++) {
    counts[i].count += 1;
    allocated += 1;
  }

  for (const entry of counts) {
    const bucket = byTopic.get(entry.id) || [];
    let taken = 0;
    for (const q of bucket) {
      if (taken >= entry.count) break;
      if (!chosenIds.has(q.id)) {
        chosen.push(q);
        chosenIds.add(q.id);
        taken += 1;
      }
    }
  }

  // Fill remainder from unused questions
  if (chosen.length < targetCount) {
    const rest = shuffle(
      pool.filter((q) => !chosenIds.has(q.id)),
      rng
    );
    for (const q of rest) {
      if (chosen.length >= targetCount) break;
      chosen.push(q);
      chosenIds.add(q.id);
    }
  }

  // Ensure minimum trap count if requested
  if (minTraps > 0) {
    let trapCount = chosen.filter((q) => q.is_trap).length;
    if (trapCount < minTraps) {
      const spareTraps = shuffle(
        pool.filter((q) => q.is_trap && !chosenIds.has(q.id)),
        rng
      );
      for (const trap of spareTraps) {
        if (trapCount >= minTraps) break;
        const replaceIdx = chosen.findIndex((q) => !q.is_trap);
        if (replaceIdx === -1) break;
        chosenIds.delete(chosen[replaceIdx].id);
        chosen[replaceIdx] = trap;
        chosenIds.add(trap.id);
        trapCount += 1;
      }
    }
  }

  return shuffle(chosen, rng);
}

/**
 * Generates an exam session object.
 *
 * Modes:
 * - 'official': exact DGT/CAP rules, blind feedback until finish, countdown timer
 * - 'cap_express': 25-question CAP quick mock (30 min, ≥12.5 pts)
 * - 'study': immediate feedback, optional topic filter and custom count
 * - 'quick': quick practice test (10, 20, or 30 questions)
 * - 'review': spaced repetition due/wrong questions
 * - 'traps': trap questions only (is_trap: true)
 * - 'updates_2026': 2026 regulatory updates only (is_update_2026: true)
 */
export function generateExam({
  questions,
  licenseType,
  mode = 'official',
  topic = null,
  count = null,
  statsMap = {},
  rng = Math.random,
  now = new Date(),
}) {
  const meta = LICENSE_META[licenseType];
  if (!meta) throw new Error(`Unknown licenseType: ${licenseType}`);

  const topics = TOPICS_BY_LICENSE[licenseType] || [];
  let selected = [];
  let blind = false;
  let durationMinutes = 0;
  let title = '';
  let officialRule = null;

  if (mode === 'official') {
    blind = true;
    durationMinutes = meta.minutes;
    title = `Simulacro oficial ${meta.shortName}`;
    officialRule = {
      scoringType: meta.scoringType,
      maxErrors: meta.maxErrors ?? null,
      safeMaxErrors: meta.safeMaxErrors ?? null,
      minScore: meta.minScore ?? null,
      safeMinScore: meta.safeMinScore ?? null,
      penalty: meta.penalty,
    };
    if (licenseType === 'CAP') {
      // Exact 75 common + 25 specific split
      const common = shuffle(
        questions.filter((q) => q.topic !== 'cap_mercancias_especifico'),
        rng
      ).slice(0, 75);
      const specific = shuffle(
        questions.filter((q) => q.topic === 'cap_mercancias_especifico'),
        rng
      ).slice(0, 25);
      selected = shuffle([...common, ...specific], rng);
    } else if (licenseType === 'B') {
      selected = sampleStratified(
        questions,
        topics,
        meta.officialCount,
        { minTraps: Math.ceil(meta.officialCount * 0.1) },
        rng
      );
    } else {
      selected = sampleStratified(questions, topics, meta.officialCount, {}, rng);
    }
  } else if (mode === 'cap_express') {
    blind = true;
    durationMinutes = meta.expressMinutes;
    title = 'Simulacro exprés CAP (25 preg.)';
    officialRule = {
      scoringType: 'points',
      minScore: meta.expressMinScore,
      safeMinScore: 16.5,
      penalty: meta.penalty,
    };
    const common = shuffle(
      questions.filter((q) => q.topic !== 'cap_mercancias_especifico'),
      rng
    ).slice(0, 19);
    const specific = shuffle(
      questions.filter((q) => q.topic === 'cap_mercancias_especifico'),
      rng
    ).slice(0, 6);
    selected = shuffle([...common, ...specific], rng);
  } else if (mode === 'review') {
    const due = getDueReviewQuestions(questions, statsMap, now);
    const target = count ? Math.min(count, due.length) : Math.min(30, due.length);
    selected = due.slice(0, target);
    title = `Repaso de fallos · ${meta.shortName}`;
  } else if (mode === 'traps') {
    const pool = questions.filter((q) => q.is_trap);
    const target = Math.min(count || 20, pool.length);
    selected = shuffle(pool, rng).slice(0, target);
    title = `Solo trampas · ${meta.shortName}`;
  } else if (mode === 'updates_2026') {
    const pool = questions.filter((q) => q.is_update_2026);
    const target = Math.min(count || 20, pool.length);
    selected = shuffle(pool, rng).slice(0, target);
    title = `Novedades 2026 · ${meta.shortName}`;
  } else if (mode === 'unseen') {
    const pool = questions.filter((q) => !statsMap[q.id] || statsMap[q.id].attempts === 0);
    const target = Math.min(count || 20, pool.length);
    selected = shuffle(pool, rng).slice(0, target);
    title = `Preguntas no vistas · ${meta.shortName}`;
  } else if (mode === 'quick_review') {
    const target = Math.min(count || 20, questions.length);
    selected = shuffle(questions, rng).slice(0, target);
    title = `Modo Repaso (lectura rápida) · ${meta.shortName}`;
  } else if (mode === 'topic' || (mode === 'study' && topic)) {
    const pool = questions.filter((q) => q.topic === topic);
    const target = count ? Math.min(count, pool.length) : pool.length;
    selected = shuffle(pool, rng).slice(0, target);
    const topicObj = topics.find((t) => t.id === topic);
    title = `Estudio: ${topicObj ? topicObj.shortLabel : topic}`;
  } else {
    // 'quick' or general 'study'
    const target = Math.min(count || 10, questions.length);
    selected = shuffle(questions, rng).slice(0, target);
    title = `Test rápido (${target} preg.) · ${meta.shortName}`;
  }

  return {
    id: `${licenseType}-${mode}-${now.getTime()}`,
    licenseType,
    mode,
    topic,
    title,
    blind,
    revealAnswer: mode === 'quick_review',
    durationSeconds: durationMinutes * 60,
    createdAt: now.toISOString(),
    officialRule,
    questions: selected.map((q) => prepareQuestionInstance(q, rng)),
  };
}

/**
 * Grades an exam using exact official Spanish rules.
 * - B / C / C+E: no penalty, blank counts as error for pass/fail in exam context
 * - CAP: +1 correct, -0.5 wrong, 0 blank
 */
export function gradeExam({ exam, answers, elapsedSeconds = 0 }) {
  const meta = LICENSE_META[exam.licenseType];
  const rule = exam.officialRule || {
    scoringType: meta.scoringType,
    maxErrors: Math.max(1, Math.floor(exam.questions.length * 0.1)),
    safeMaxErrors: Math.max(0, Math.floor(exam.questions.length * 0.06)),
    minScore: exam.questions.length * 0.5,
    safeMinScore: exam.questions.length * 0.65,
    penalty: meta.penalty,
  };

  let correct = 0;
  let wrong = 0;
  let unanswered = 0;
  const byTopic = {};
  const details = [];

  for (const q of exam.questions) {
    const selectedKey = answers[q.id] ?? null;
    const isAnswered = selectedKey !== null && selectedKey !== undefined && selectedKey !== '';
    const isCorrect = isAnswered && selectedKey === q.correct_key;

    if (!isAnswered) unanswered += 1;
    else if (isCorrect) correct += 1;
    else wrong += 1;

    if (!byTopic[q.topic]) byTopic[q.topic] = { total: 0, correct: 0, wrong: 0, unanswered: 0 };
    byTopic[q.topic].total += 1;
    if (!isAnswered) byTopic[q.topic].unanswered += 1;
    else if (isCorrect) byTopic[q.topic].correct += 1;
    else byTopic[q.topic].wrong += 1;

    details.push({
      questionId: q.id,
      topic: q.topic,
      selectedKey,
      correctKey: q.correct_key,
      isCorrect,
      isAnswered,
    });
  }

  const total = exam.questions.length;
  const errors = wrong + unanswered;
  let score = correct;
  let passed = false;
  let passedSafeMargin = false;
  let accuracyPct = total > 0 ? Math.round((correct / total) * 100) : 0;

  if (rule.scoringType === 'points') {
    score = Number((correct - wrong * (rule.penalty ?? 0.5)).toFixed(2));
    passed = score >= rule.minScore;
    passedSafeMargin = score >= (rule.safeMinScore ?? rule.minScore);
  } else {
    passed = errors <= rule.maxErrors;
    passedSafeMargin = errors <= (rule.safeMaxErrors ?? rule.maxErrors);
  }

  return {
    examId: exam.id,
    licenseType: exam.licenseType,
    mode: exam.mode,
    title: exam.title,
    blind: exam.blind,
    total,
    correct,
    wrong,
    unanswered,
    errors,
    score,
    scoringType: rule.scoringType,
    maxErrors: rule.maxErrors ?? null,
    minScore: rule.minScore ?? null,
    passed,
    passedSafeMargin,
    accuracyPct,
    elapsedSeconds,
    byTopic,
    details,
    finishedAt: new Date().toISOString(),
  };
}

const CATEGORY_HINTS = {
  peligro: 'Triángulo rojo = peligro próximo (precaución y moderar velocidad).',
  prioridad: 'Forma única (octógono/triángulo invertido) = regla de prioridad.',
  prohibicion: 'Círculo con borde rojo = prohibición de entrada, maniobra o acción.',
  restriccion: 'Círculo rojo con cifra/flecha = restricción de paso (peso, ancho, alto, largo).',
  obligacion: 'Círculo azul = obligación de sentido, usuario o equipamiento.',
  fin_prohibicion: 'Círculo blanco tachado en negro = fin de prohibición o restricción.',
  indicacion: 'Cuadrado/rectángulo azul o blanco = información e indicación útil.',
  carriles: 'Señal de carriles (S-50 a S-73) = indica distribución, velocidad mínima o sentido de cada carril.',
  servicios: 'Rectángulo azul con recuadro blanco (S-100 a S-129) = indica la situación de un servicio útil en carretera.',
  orientacion: 'Señal de orientación, identificación o hito (S-200 a S-770) = identifica vías, poblaciones, salidas y puntos kilométricos.',
  paneles: 'Panel complementario = precisa distancia, extensión o tipo de usuario.',
  obras: 'Fondo amarillo = señalización provisional de obras (prevalece sobre la fija).',
};

/**
 * Generates a visual traffic signs quiz from the RD 465/2025 catalog.
 */
export function generateSignsQuiz({
  signs = [],
  category = 'all',
  only2025 = false,
  count = 15,
  rng = Math.random,
  now = new Date(),
}) {
  let pool = signs.slice();
  if (category && category !== 'all') pool = pool.filter((s) => s.categoria === category);
  if (only2025) pool = pool.filter((s) => s.es_nueva_2025);

  const selected = shuffle(pool, rng).slice(0, Math.min(count, pool.length));
  const questions = selected.map((sign) => {
    const sameCat = signs.filter(
      (s) => s.categoria === sign.categoria && s.codigo !== sign.codigo && s.nombre !== sign.nombre
    );
    const otherCat = signs.filter((s) => s.categoria !== sign.categoria && s.nombre !== sign.nombre);
    const distractors = [];
    const usedNames = new Set([sign.nombre.toLowerCase()]);

    for (const cand of [...shuffle(sameCat, rng), ...shuffle(otherCat, rng)]) {
      if (distractors.length >= 2) break;
      const key = cand.nombre.toLowerCase();
      if (usedNames.has(key)) continue;
      usedNames.add(key);
      distractors.push(cand);
    }

    const rawOpts = shuffle(
      [
        { text: sign.nombre, correct: true },
        ...distractors.map((d) => ({ text: d.nombre, correct: false })),
      ],
      rng
    );
    const keys = ['A', 'B', 'C'];
    let correctKey = 'A';
    const options = rawOpts.map((o, i) => {
      if (o.correct) correctKey = keys[i];
      return { key: keys[i], text: o.text };
    });

    return {
      id: `SIGN-${sign.codigo}`,
      license_type: 'B',
      topic: 'senales_visuales',
      is_trap: false,
      is_update_2026: Boolean(sign.es_nueva_2025),
      sign_code: sign.codigo,
      sign_svg: sign.imagen,
      law_ref: sign.es_nueva_2025
        ? 'RD 465/2025 (BOE-A-2025-12199) · Catálogo vigente'
        : 'RGCir (RD 1428/2003) · Catálogo de señales',
      question_text: `¿Qué indica esta señal de tráfico?`,
      options,
      correct_key: correctKey,
      explanation: `${sign.codigo} — ${sign.nombre}. ${sign.descripcion}`,
      mnemonic_trick: CATEGORY_HINTS[sign.categoria] || 'Observa forma y color antes de leer el pictograma.',
    };
  });

  const label =
    only2025
      ? 'Test visual: Señales nuevas 2025'
      : category && category !== 'all'
        ? `Test visual: ${category}`
        : 'Test visual de señales (RD 465/2025)';

  return {
    id: `SIGNS-${category}-${now.getTime()}`,
    licenseType: 'B',
    mode: 'signs',
    topic: 'senales_visuales',
    title: label,
    blind: false,
    skipGlobalStats: true,
    durationSeconds: 0,
    createdAt: now.toISOString(),
    officialRule: {
      scoringType: 'errors',
      maxErrors: Math.max(1, Math.floor(questions.length * 0.15)),
      safeMaxErrors: Math.max(0, Math.floor(questions.length * 0.1)),
      penalty: 0,
    },
    questions,
  };
}

