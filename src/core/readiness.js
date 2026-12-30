import { READINESS_THRESHOLDS, TOPICS_BY_LICENSE } from './config.js';

/**
 * Calculates the 0-100% readiness index and the 4 blocking criteria
 * for a given license bank, stats map, and exam history.
 */
export function calculateReadiness({ questions, licenseType, statsMap = {}, examHistory = [] }) {
  const totalQuestions = questions.length;
  const topics = TOPICS_BY_LICENSE[licenseType] || [];

  // 1. Coverage: unique questions answered correctly at least once >= 95%
  let coveredCount = 0;
  for (const q of questions) {
    const st = statsMap[q.id];
    if (st && ((st.correct_count || 0) > 0 || st.correct_streak > 0 || st.mastered)) {
      coveredCount += 1;
    }
  }
  const coveragePct = totalQuestions > 0 ? Math.round((coveredCount / totalQuestions) * 100) : 0;
  const coverageMet = totalQuestions > 0 && coveragePct >= READINESS_THRESHOLDS.coveragePct;

  // 2. Streak: last 10 official blind exams passed within safe margin
  const officialExams = examHistory
    .filter((e) => e.licenseType === licenseType && e.mode === 'official' && e.blind)
    .slice()
    .sort((a, b) => (b.finishedAt || '').localeCompare(a.finishedAt || ''));

  let safeStreak = 0;
  for (const ex of officialExams) {
    if (ex.passedSafeMargin) safeStreak += 1;
    else break;
  }
  const streakTarget = READINESS_THRESHOLDS.officialStreak;
  const streakMet = safeStreak >= streakTarget;

  // 3. Trap & 2026 updates accuracy >= 95%
  const specialQs = questions.filter((q) => q.is_trap || q.is_update_2026);
  let specialAttempts = 0;
  let specialCorrect = 0;
  for (const q of specialQs) {
    const st = statsMap[q.id];
    if (st && st.attempts > 0) {
      specialAttempts += st.attempts;
      specialCorrect += st.correct_count || 0;
    }
  }
  const trapAccuracyPct =
    specialAttempts > 0 ? Math.round((specialCorrect / specialAttempts) * 100) : 0;
  const trapMet =
    specialQs.length === 0 ||
    (specialAttempts > 0 && trapAccuracyPct >= READINESS_THRESHOLDS.trapAccuracyPct);

  // 4. Zero weak topics: every topic with >= 88% accuracy
  const topicStats = topics.map((t) => {
    const qs = questions.filter((q) => q.topic === t.id);
    let attempts = 0;
    let correct = 0;
    let answeredUnique = 0;
    for (const q of qs) {
      const st = statsMap[q.id];
      if (st && st.attempts > 0) {
        answeredUnique += 1;
        attempts += st.attempts;
        correct += st.correct_count || 0;
      }
    }
    const accuracyPct = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
    const isWeak = attempts === 0 || accuracyPct < READINESS_THRESHOLDS.minTopicAccuracyPct;
    return {
      id: t.id,
      label: t.label,
      shortLabel: t.shortLabel,
      total: qs.length,
      answeredUnique,
      attempts,
      correct,
      accuracyPct,
      isWeak,
    };
  });

  const weakTopics = topicStats.filter((t) => t.isWeak);
  const noWeakTopicsMet = topicStats.length > 0 && weakTopics.length === 0;
  const strongTopicsPct =
    topicStats.length > 0
      ? Math.round(((topicStats.length - weakTopics.length) / topicStats.length) * 100)
      : 0;

  // Weighted overall 0-100 readiness score
  const score = Math.round(
    Math.min(1, coveragePct / READINESS_THRESHOLDS.coveragePct) * 30 +
      Math.min(1, safeStreak / streakTarget) * 30 +
      Math.min(1, trapAccuracyPct / READINESS_THRESHOLDS.trapAccuracyPct) * 20 +
      (strongTopicsPct / 100) * 20
  );

  const ready = coverageMet && streakMet && trapMet && noWeakTopicsMet;

  return {
    licenseType,
    score,
    ready,
    totalQuestions,
    coveredCount,
    coveragePct,
    safeStreak,
    streakTarget,
    officialExamCount: officialExams.length,
    trapTotal: specialQs.length,
    trapAttempts: specialAttempts,
    trapAccuracyPct,
    topicStats,
    weakTopics,
    criteria: [
      {
        id: 'coverage',
        label: 'Cobertura del banco',
        detail: `${coveredCount} / ${totalQuestions} acertadas al menos una vez`,
        valueText: `${coveragePct}%`,
        targetText: `≥ ${READINESS_THRESHOLDS.coveragePct}%`,
        progress: Math.min(100, Math.round((coveragePct / READINESS_THRESHOLDS.coveragePct) * 100)),
        met: coverageMet,
      },
      {
        id: 'streak',
        label: 'Racha de simulacros oficiales',
        detail:
          licenseType === 'CAP'
            ? 'Últimos 10 simulacros ciegos con ≥ 65 puntos'
            : licenseType === 'B'
              ? 'Últimos 10 simulacros ciegos con ≤ 2 fallos'
              : 'Últimos 10 simulacros ciegos con ≤ 1 fallo',
        valueText: `${safeStreak} / ${streakTarget}`,
        targetText: `${streakTarget} seguidos`,
        progress: Math.min(100, Math.round((safeStreak / streakTarget) * 100)),
        met: streakMet,
      },
      {
        id: 'traps',
        label: 'Dominio de trampas y novedades 2026',
        detail: `${specialCorrect} aciertos sobre ${specialAttempts} intentos`,
        valueText: specialAttempts > 0 ? `${trapAccuracyPct}%` : '—',
        targetText: `≥ ${READINESS_THRESHOLDS.trapAccuracyPct}%`,
        progress: Math.min(
          100,
          Math.round((trapAccuracyPct / READINESS_THRESHOLDS.trapAccuracyPct) * 100)
        ),
        met: trapMet,
      },
      {
        id: 'topics',
        label: 'Cero bloques débiles',
        detail:
          weakTopics.length === 0
            ? 'Todos los bloques superan el mínimo'
            : `${weakTopics.length} bloque(s) por debajo del ${READINESS_THRESHOLDS.minTopicAccuracyPct}%`,
        valueText: `${topicStats.length - weakTopics.length} / ${topicStats.length}`,
        targetText: `≥ ${READINESS_THRESHOLDS.minTopicAccuracyPct}% cada uno`,
        progress: strongTopicsPct,
        met: noWeakTopicsMet,
      },
    ],
  };
}
