/**
 * Validates EU driving and rest times according to Regulation (EC) No 561/2006.
 * All time arguments are in minutes unless otherwise noted.
 */
export const TACHO_LIMITS = {
  maxContinuousMin: 270, // 4h 30m
  normalBreakMin: 45,
  splitBreakFirstMin: 15,
  splitBreakSecondMin: 30,
  normalDailyDriveMin: 540, // 9h
  extendedDailyDriveMin: 600, // 10h
  maxExtendedDaysPerWeek: 2,
  maxWeeklyDriveMin: 3360, // 56h
  maxBiweeklyDriveMin: 5400, // 90h
  normalDailyRestMin: 660, // 11h
  splitDailyRestFirstMin: 180, // 3h
  splitDailyRestSecondMin: 540, // 9h
  reducedDailyRestMin: 540, // 9h
  maxReducedRestsBetweenWeekly: 3,
  normalWeeklyRestHours: 45,
  reducedWeeklyRestHours: 24,
};

export function formatMinutes(totalMin) {
  const m = Math.max(0, Math.round(totalMin));
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return `${h} h ${String(rem).padStart(2, '0')} min`;
}

/**
 * Evaluates a driver's planned schedule against Reg. (CE) 561/2006.
 * @param {object} input
 * @param {number} input.continuousDriveMin
 * @param {boolean} input.splitBreak
 * @param {number} input.breakFirstMin
 * @param {number} input.breakSecondMin
 * @param {number} input.dailyDriveMin
 * @param {number} input.extendedDaysUsed
 * @param {number} input.weeklyDriveHours
 * @param {number} input.prevWeekDriveHours
 * @param {boolean} input.splitDailyRest
 * @param {number} input.restFirstHours
 * @param {number} input.restSecondHours
 * @param {number} input.reducedRestsUsed
 * @param {number} input.weeklyRestHours
 */
export function evaluateTachograph(input) {
  const checks = [];

  // 1. Continuous driving & break
  const breakValid = input.splitBreak
    ? input.breakFirstMin >= TACHO_LIMITS.splitBreakFirstMin &&
      input.breakSecondMin >= TACHO_LIMITS.splitBreakSecondMin
    : input.breakFirstMin >= TACHO_LIMITS.normalBreakMin;

  let breakDetail;
  if (input.continuousDriveMin <= TACHO_LIMITS.maxContinuousMin) {
    if (breakValid) {
      breakDetail = input.splitBreak
        ? `Pausa fraccionada válida (${input.breakFirstMin} + ${input.breakSecondMin} min, en orden ≥15 + ≥30).`
        : `Pausa continua válida (${input.breakFirstMin} min ≥ 45 min).`;
    } else if (input.splitBreak) {
      if (input.breakFirstMin >= 30 && input.breakSecondMin >= 15 && input.breakFirstMin < 45) {
        breakDetail =
          'Orden inválido: el fraccionamiento 30 + 15 NO es reglamentario. Debe ser al menos 15 min primero y 30 min después.';
      } else {
        breakDetail = `Pausa fraccionada insuficiente (${input.breakFirstMin} + ${input.breakSecondMin} min). Mínimo exigido: 15 min primero y 30 min después.`;
      }
    } else {
      breakDetail = `Pausa insuficiente (${input.breakFirstMin} min). Mínimo: 45 min continuos (o 15 + 30 min).`;
    }
  } else {
    breakDetail = `Excede las 4 h 30 min máximas de conducción ininterrumpida (${formatMinutes(input.continuousDriveMin)}).`;
  }

  checks.push({
    id: 'continuous_break',
    title: 'Conducción ininterrumpida y pausa',
    ok: input.continuousDriveMin <= TACHO_LIMITS.maxContinuousMin && breakValid,
    detail: breakDetail,
  });

  // 2. Daily driving
  let dailyOk = true;
  let dailyDetail = `Jornada ordinaria válida (${formatMinutes(input.dailyDriveMin)} ≤ 9 h 00 min).`;
  if (input.dailyDriveMin > TACHO_LIMITS.extendedDailyDriveMin) {
    dailyOk = false;
    dailyDetail = `Supera el máximo absoluto diario de 10 horas (${formatMinutes(input.dailyDriveMin)}).`;
  } else if (input.dailyDriveMin > TACHO_LIMITS.normalDailyDriveMin) {
    if (input.extendedDaysUsed <= TACHO_LIMITS.maxExtendedDaysPerWeek) {
      dailyDetail = `Ampliación válida hasta 10 h (${input.extendedDaysUsed} de ${TACHO_LIMITS.maxExtendedDaysPerWeek} usadas esta semana).`;
    } else {
      dailyOk = false;
      dailyDetail = `Excedido el cupo de ampliaciones a 10 h (${input.extendedDaysUsed} veces; máximo 2 por semana).`;
    }
  }
  checks.push({
    id: 'daily_drive',
    title: 'Conducción diaria',
    ok: dailyOk,
    detail: dailyDetail,
  });

  // 3. Weekly & Biweekly driving
  const weeklyMin = input.weeklyDriveHours * 60;
  const biweeklyHours = input.weeklyDriveHours + input.prevWeekDriveHours;
  const weekOk = weeklyMin <= TACHO_LIMITS.maxWeeklyDriveMin;
  const biweekOk = biweeklyHours * 60 <= TACHO_LIMITS.maxBiweeklyDriveMin;

  checks.push({
    id: 'weekly_biweekly',
    title: 'Límite semanal y bisemanal',
    ok: weekOk && biweekOk,
    detail: !weekOk
      ? `Excede 56 h semanales (${input.weeklyDriveHours} h).`
      : !biweekOk
        ? `Excede 90 h bisemanales acumuladas (${biweeklyHours} h en dos semanas).`
        : `Correcto: ${input.weeklyDriveHours} h / 56 h esta semana · ${biweeklyHours} h / 90 h acumuladas.`,
  });

  // 4. Daily rest
  let restOk = true;
  let restDetail = '';
  if (input.splitDailyRest) {
    restOk =
      input.restFirstHours >= 3 && input.restSecondHours >= 9;
    restDetail = restOk
      ? `Descanso diario normal fraccionado válido (${input.restFirstHours} h + ${input.restSecondHours} h = ${input.restFirstHours + input.restSecondHours} h).`
      : `Fraccionamiento inválido (${input.restFirstHours} h + ${input.restSecondHours} h). Exige mínimo 3 h primero y 9 h después (12 h totales).`;
  } else if (input.restFirstHours >= 11) {
    restDetail = `Descanso diario normal válido (${input.restFirstHours} h ≥ 11 h).`;
  } else if (input.restFirstHours >= 9) {
    if (input.reducedRestsUsed <= TACHO_LIMITS.maxReducedRestsBetweenWeekly) {
      restDetail = `Descanso diario reducido válido (${input.restFirstHours} h; ${input.reducedRestsUsed} de 3 permitidos entre descansos semanales).`;
    } else {
      restOk = false;
      restDetail = `Excedido el límite de 3 descansos diarios reducidos entre descansos semanales (${input.reducedRestsUsed}).`;
    }
  } else {
    restOk = false;
    restDetail = `Descanso diario insuficiente (${input.restFirstHours} h). Mínimo absoluto: 9 h (reducido) o 11 h (normal).`;
  }
  checks.push({
    id: 'daily_rest',
    title: 'Descanso diario',
    ok: restOk,
    detail: restDetail,
  });

  // 5. Weekly rest
  let wRestOk = true;
  let wRestDetail = '';
  if (input.weeklyRestHours >= TACHO_LIMITS.normalWeeklyRestHours) {
    wRestDetail = `Descanso semanal normal válido (${input.weeklyRestHours} h ≥ 45 h). Debe realizarse fuera de la cabina.`;
  } else if (input.weeklyRestHours >= TACHO_LIMITS.reducedWeeklyRestHours) {
    const deficit = TACHO_LIMITS.normalWeeklyRestHours - input.weeklyRestHours;
    wRestDetail = `Descanso semanal reducido (${input.weeklyRestHours} h). Compensar ${deficit} h juntas + otro descanso ≥ 9 h antes del fin de la 3.ª semana siguiente.`;
  } else {
    wRestOk = false;
    wRestDetail = `Descanso semanal insuficiente (${input.weeklyRestHours} h). Mínimo reducido: 24 h.`;
  }
  checks.push({
    id: 'weekly_rest',
    title: 'Descanso semanal',
    ok: wRestOk,
    detail: wRestDetail,
  });

  const allOk = checks.every((c) => c.ok);
  const remainingThisWeek = Math.max(
    0,
    Math.min(56 - input.weeklyDriveHours, 90 - biweeklyHours)
  );

  return {
    allOk,
    checks,
    remainingBiweeklyHours: Math.max(0, 90 - biweeklyHours),
    remainingWeekHours: remainingThisWeek,
  };
}
