import { describe, expect, it } from 'vitest';
import { calculateReadiness } from '../src/core/readiness.js';
import { TOPICS_BY_LICENSE } from '../src/core/config.js';

describe('readiness', () => {
  const sampleQs = TOPICS_BY_LICENSE.B.map((t, i) => ({
    id: `Q-${i}`,
    license_type: 'B',
    topic: t.id,
    is_trap: i < 2,
    is_update_2026: i === 0,
  }));

  it('returns 0% and not ready when user has no activity', () => {
    const r = calculateReadiness({ questions: sampleQs, licenseType: 'B', statsMap: {}, examHistory: [] });
    expect(r.score).toBe(0);
    expect(r.ready).toBe(false);
  });

  it('unlocks ready only when all 4 blocking criteria are simultaneously met', () => {
    const statsMap = {};
    sampleQs.forEach((q) => {
      statsMap[q.id] = {
        question_id: q.id,
        attempts: 1,
        correct_count: 1,
        correct_streak: 1,
        mastered: false,
      };
    });
    const history = Array.from({ length: 10 }, (_, i) => ({
      examId: `E-${i}`,
      licenseType: 'B',
      mode: 'official',
      blind: true,
      passedSafeMargin: true,
      finishedAt: `2026-12-${String(i + 1).padStart(2, '0')}T10:00:00Z`,
    }));

    const full = calculateReadiness({ questions: sampleQs, licenseType: 'B', statsMap, examHistory: history });
    expect(full.score).toBe(100);
    expect(full.ready).toBe(true);

    // Break streak -> no longer ready
    history[9].passedSafeMargin = false;
    const broken = calculateReadiness({ questions: sampleQs, licenseType: 'B', statsMap, examHistory: history });
    expect(broken.ready).toBe(false);
  });
});
