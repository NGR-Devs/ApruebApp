export const REVIEW_INTERVALS_DAYS = [1, 3, 7, 14];

/**
 * Formats a Date into YYYY-MM-DD in local calendar coordinates (or UTC when passed ISO date).
 * @param {Date} date
 */
export function toIsoDay(date = new Date()) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(baseDate, days) {
  const dt = new Date(baseDate.getTime());
  dt.setUTCDate(dt.getUTCDate() + days);
  return toIsoDay(dt);
}

/**
 * Updates per-question spaced repetition stats after a user answers.
 * Intervals: 1, 3, 7, 14 days on consecutive correct answers.
 * Mastered when correct_streak reaches >= 3.
 * Wrong answer resets streak to 0 and schedules review immediately (today).
 *
 * @param {object | undefined} previous
 * @param {string} questionId
 * @param {boolean} isCorrect
 * @param {Date} [now]
 */
export function updateQuestionStat(previous, questionId, isCorrect, now = new Date()) {
  const prev = previous || {
    question_id: questionId,
    attempts: 0,
    correct_count: 0,
    wrong_count: 0,
    correct_streak: 0,
    next_review_date: toIsoDay(now),
    mastered: false,
    last_result: null,
    last_answered_at: null,
  };

  const attempts = prev.attempts + 1;
  const correct_count = (prev.correct_count || 0) + (isCorrect ? 1 : 0);
  const wrong_count = (prev.wrong_count || 0) + (isCorrect ? 0 : 1);

  let correct_streak;
  let next_review_date;
  let mastered;

  if (isCorrect) {
    correct_streak = prev.correct_streak + 1;
    const intervalIdx = Math.min(correct_streak - 1, REVIEW_INTERVALS_DAYS.length - 1);
    next_review_date = addDaysIso(now, REVIEW_INTERVALS_DAYS[intervalIdx]);
    mastered = correct_streak >= 3;
  } else {
    correct_streak = 0;
    next_review_date = toIsoDay(now);
    mastered = false;
  }

  return {
    question_id: questionId,
    attempts,
    correct_count,
    wrong_count,
    correct_streak,
    next_review_date,
    mastered,
    last_result: isCorrect ? 'correct' : 'wrong',
    last_answered_at: now.toISOString(),
  };
}

/**
 * Returns questions that have been answered wrongly or are due for spaced review.
 * Prioritizes active wrong answers not yet mastered.
 *
 * @param {Array<object>} questions
 * @param {Record<string, object>} statsMap
 * @param {Date} [now]
 */
export function getDueReviewQuestions(questions, statsMap, now = new Date()) {
  const today = toIsoDay(now);
  return questions
    .filter((q) => {
      const st = statsMap[q.id];
      if (!st || st.attempts === 0) return false;
      if (st.mastered) return false;
      if (st.last_result === 'wrong') return true;
      return Boolean(st.next_review_date && st.next_review_date <= today);
    })
    .sort((a, b) => {
      const sa = statsMap[a.id];
      const sb = statsMap[b.id];
      if (sa.last_result !== sb.last_result) {
        return sa.last_result === 'wrong' ? -1 : 1;
      }
      return (sa.next_review_date || '').localeCompare(sb.next_review_date || '');
    });
}
