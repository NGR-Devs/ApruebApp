import { describe, expect, it } from 'vitest';
import { getDueReviewQuestions, updateQuestionStat } from '../src/core/spacedRepetition.js';

describe('spacedRepetition', () => {
  const base = new Date('2026-12-01T10:00:00Z');

  it('progresses intervals 1 -> 3 -> 7 -> 14 days and masters at 3 consecutive correct', () => {
    let st = updateQuestionStat(undefined, 'Q1', true, base);
    expect(st.correct_streak).toBe(1);
    expect(st.next_review_date).toBe('2026-12-02');
    expect(st.mastered).toBe(false);

    st = updateQuestionStat(st, 'Q1', true, base);
    expect(st.correct_streak).toBe(2);
    expect(st.next_review_date).toBe('2026-12-04');
    expect(st.mastered).toBe(false);

    st = updateQuestionStat(st, 'Q1', true, base);
    expect(st.correct_streak).toBe(3);
    expect(st.next_review_date).toBe('2026-12-08');
    expect(st.mastered).toBe(true);

    st = updateQuestionStat(st, 'Q1', true, base);
    expect(st.correct_streak).toBe(4);
    expect(st.next_review_date).toBe('2026-12-15');
    expect(st.mastered).toBe(true);
  });

  it('resets streak and schedules immediate review on wrong answer', () => {
    let st = updateQuestionStat(undefined, 'Q2', true, base);
    st = updateQuestionStat(st, 'Q2', true, base);
    st = updateQuestionStat(st, 'Q2', false, base);
    expect(st.correct_streak).toBe(0);
    expect(st.mastered).toBe(false);
    expect(st.next_review_date).toBe('2026-12-01');
    expect(st.last_result).toBe('wrong');

    const due = getDueReviewQuestions([{ id: 'Q2' }], { Q2: st }, base);
    expect(due.map((q) => q.id)).toEqual(['Q2']);
  });
});
