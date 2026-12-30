import { describe, expect, it } from 'vitest';
import { evaluateTachograph } from '../src/core/tachograph.js';

const validBase = {
  continuousDriveMin: 270,
  splitBreak: true,
  breakFirstMin: 15,
  breakSecondMin: 30,
  dailyDriveMin: 540,
  extendedDaysUsed: 2,
  weeklyDriveHours: 50,
  prevWeekDriveHours: 40,
  splitDailyRest: true,
  restFirstHours: 3,
  restSecondHours: 9,
  reducedRestsUsed: 2,
  weeklyRestHours: 45,
};

describe('tachograph (Reg. CE 561/2006)', () => {
  it('accepts a fully compliant schedule including 15+30 break and 3+9 rest', () => {
    const res = evaluateTachograph(validBase);
    expect(res.allOk).toBe(true);
    expect(res.remainingBiweeklyHours).toBe(0);
  });

  it('rejects reversed 30+15 split break order', () => {
    const res = evaluateTachograph({ ...validBase, breakFirstMin: 30, breakSecondMin: 15 });
    const chk = res.checks.find((c) => c.id === 'continuous_break');
    expect(chk.ok).toBe(false);
    expect(chk.detail).toMatch(/30 \+ 15 NO es reglamentario/);
  });

  it('rejects exceeding 2 extended 10h days or 90h biweekly limit', () => {
    const res = evaluateTachograph({
      ...validBase,
      dailyDriveMin: 600,
      extendedDaysUsed: 3,
      weeklyDriveHours: 55,
      prevWeekDriveHours: 40,
    });
    expect(res.checks.find((c) => c.id === 'daily_drive').ok).toBe(false);
    expect(res.checks.find((c) => c.id === 'weekly_biweekly').ok).toBe(false);
  });
});
