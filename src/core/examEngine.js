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
