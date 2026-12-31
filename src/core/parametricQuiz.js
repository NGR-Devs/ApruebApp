/**
 * Dynamic parametric question generator backed by exact Spanish & EU traffic law.
 * Solves the finite-bank bottleneck by generating hundreds of unique, non-repeating
 * practice combinations (speeds, alcohol limits, points, ITV, overhangs, tachograph)
 * without inflating JSON assets or relying on external servers.
 */

function pick(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

function buildOptions(correctText, distractors, rng) {
  const unique = [];
  const seen = new Set([correctText]);
  for (const d of distractors) {
    if (!seen.has(d)) {
      seen.add(d);
      unique.push(d);
    }
  }
  const chosen = unique.slice(0, 2);
  const all = [
    { text: correctText, correct: true },
    ...chosen.map((text) => ({ text, correct: false })),
  ];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  const keys = ['A', 'B', 'C'];
  let correct_key = 'A';
  const options = all.map((o, idx) => {
    if (o.correct) correct_key = keys[idx];
    return { key: keys[idx], text: o.text };
  });
  return { options, correct_key };
}

const SPEED_RULES = [
  { vehicle: 'un turismo', road: 'autopista o autovía', max: 120, min: 60 },
  { vehicle: 'un turismo', road: 'carretera convencional', max: 90, min: 45 },
  { vehicle: 'un turismo', road: 'vía urbana de 1 carril por sentido', max: 30, min: null },
  { vehicle: 'un turismo', road: 'vía urbana de 2 o más carriles por sentido', max: 50, min: null },
  { vehicle: 'un turismo', road: 'vía urbana de plataforma única (calzada y acera al mismo nivel)', max: 20, min: null },
  { vehicle: 'una autocaravana de hasta 3.500 kg', road: 'autopista o autovía', max: 120, min: 60 },
  { vehicle: 'una autocaravana de hasta 3.500 kg', road: 'carretera convencional', max: 90, min: 45 },
  { vehicle: 'una motocicleta', road: 'autopista o autovía', max: 120, min: 60 },
  { vehicle: 'una motocicleta', road: 'carretera convencional', max: 90, min: 45 },
  { vehicle: 'un autobús', road: 'autopista o autovía', max: 100, min: 60 },
  { vehicle: 'un autobús', road: 'carretera convencional', max: 90, min: 45 },
  { vehicle: 'un camión de más de 3.500 kg', road: 'autopista o autovía', max: 90, min: 60 },
  { vehicle: 'un camión de más de 3.500 kg', road: 'carretera convencional', max: 80, min: 40 },
  { vehicle: 'un turismo con remolque ligero (≤ 750 kg)', road: 'autopista o autovía', max: 90, min: 60 },
  { vehicle: 'un turismo con remolque', road: 'carretera convencional', max: 80, min: 40 },
  { vehicle: 'una furgoneta', road: 'autopista o autovía', max: 100, min: 60 },
  { vehicle: 'una furgoneta', road: 'carretera convencional', max: 90, min: 45 },
  { vehicle: 'un ciclomotor', road: 'carretera convencional', max: 45, min: null },
  { vehicle: 'un vehículo que transporta mercancías peligrosas (ADR)', road: 'autopista o autovía', max: 80, min: 60 },
  { vehicle: 'un vehículo que transporta mercancías peligrosas (ADR)', road: 'carretera convencional', max: 70, min: 35 },
];

const ALCOHOL_RULES = [
  { driver: 'un conductor general (más de 2 años de experiencia)', unit: 'mg/l en aire espirado', val: '0,25 mg/l', dist: ['0,15 mg/l', '0,50 mg/l', '0,30 mg/l', '0,0 mg/l'] },
  { driver: 'un conductor general (más de 2 años de experiencia)', unit: 'g/l en sangre', val: '0,50 g/l', dist: ['0,30 g/l', '0,25 g/l', '0,80 g/l', '0,0 g/l'] },
  { driver: 'un conductor novel (primeros 2 años tras obtener su primer permiso)', unit: 'mg/l en aire espirado', val: '0,15 mg/l', dist: ['0,25 mg/l', '0,30 mg/l', '0,0 mg/l', '0,50 mg/l'] },
  { driver: 'un conductor novel (primeros 2 años)', unit: 'g/l en sangre', val: '0,30 g/l', dist: ['0,50 g/l', '0,15 g/l', '0,60 g/l', '0,0 g/l'] },
  { driver: 'un conductor profesional (camión > 3.500 kg, autobús, taxi o ADR)', unit: 'mg/l en aire espirado', val: '0,15 mg/l', dist: ['0,25 mg/l', '0,30 mg/l', '0,0 mg/l', '0,40 mg/l'] },
  { driver: 'un conductor menor de edad (en ciclomotor, cuadriciclo ligero, bici o VMP)', unit: 'mg/l en aire espirado', val: '0,0 mg/l', dist: ['0,15 mg/l', '0,25 mg/l', '0,05 mg/l', '0,30 mg/l'] },
];

const POINTS_RULES = [
  { offence: 'sujetar el teléfono móvil con la mano mientras conduce', pts: 6, dist: [3, 4, 2] },
  { offence: 'no llevar puesto el cinturón de seguridad o un sistema de retención infantil', pts: 4, dist: [3, 6, 2] },
  { offence: 'arrojar a la vía colillas u objetos que puedan provocar incendios o accidentes', pts: 6, dist: [4, 3, 2] },
  { offence: 'adelantar poniendo en peligro a ciclistas o sin respetar la distancia lateral mínima de 1,5 m', pts: 6, dist: [4, 3, 2] },
  { offence: 'conducir con auriculares conectados a un reproductor de música', pts: 3, dist: [4, 6, 2] },
  { offence: 'saltarse una señal de STOP, ceda el paso o un semáforo en rojo', pts: 4, dist: [3, 6, 2] },
  { offence: 'conducir bajo la influencia de drogas con presencia en el organismo', pts: 6, dist: [4, 3, 2] },
  { offence: 'circular en sentido contrario al establecido', pts: 6, dist: [4, 3, 2] },
  { offence: 'realizar un cambio de sentido incumpliendo las disposiciones reglamentarias', pts: 3, dist: [4, 6, 2] },
  { offence: 'llevar en el vehículo un detector de radares instalado (esté encendido o no)', pts: 3, dist: [4, 6, 2] },
];

const ITV_RULES = [
  { vehicle: 'un turismo particular', age: 'nuevo (desde su primera matriculación)', ans: 'A los 4 años', dist: ['A los 2 años', 'A los 3 años', 'Al año'] },
  { vehicle: 'un turismo particular', age: 'de entre 4 y 10 años de antigüedad', ans: 'Cada 2 años', dist: ['Cada año', 'Cada 3 años', 'Cada 6 meses'] },
  { vehicle: 'un turismo particular', age: 'de más de 10 años de antigüedad', ans: 'Cada año', dist: ['Cada 2 años', 'Cada 6 meses', 'Cada 3 años'] },
  { vehicle: 'una motocicleta', age: 'nueva (desde su primera matriculación)', ans: 'A los 4 años', dist: ['A los 2 años', 'A los 3 años', 'Al año'] },
  { vehicle: 'un ciclomotor', age: 'nuevo (desde su primera matriculación)', ans: 'A los 3 años', dist: ['A los 4 años', 'A los 2 años', 'Cada año'] },
  { vehicle: 'un camión de más de 3.500 kg', age: 'de más de 10 años de antigüedad', ans: 'Cada 6 meses', dist: ['Cada año', 'Cada 2 años', 'Cada 3 meses'] },
];

const OVERHANG_RULES = [
  { vehicle: 'un turismo', type: 'carga indivisible por la parte trasera', ans: 'Hasta un 15% de la longitud del vehículo', dist: ['Hasta un 10% de la longitud del vehículo', 'Hasta 2 metros fijos', 'No puede sobresalir nunca'] },
  { vehicle: 'un turismo', type: 'carga divisible por la parte trasera', ans: 'Hasta un 10% de la longitud del vehículo', dist: ['Hasta un 15% de la longitud del vehículo', 'Hasta un 20% de la longitud del vehículo', 'Hasta 1 metro fijo'] },
  { vehicle: 'una motocicleta o bicicleta', type: 'carga por la parte trasera', ans: 'Hasta 0,25 metros', dist: ['Hasta 0,50 metros', 'Hasta 1 metro', 'No puede sobresalir'] },
  { vehicle: 'una motocicleta o bicicleta', type: 'carga por cada lateral respecto al eje longitudinal', ans: 'Hasta 0,50 metros', dist: ['Hasta 0,25 metros', 'Hasta 0,40 metros', 'No puede sobresalir'] },
  { vehicle: 'un camión rígido de 10 metros', type: 'carga indivisible por la parte trasera', ans: 'Hasta 2 metros (por el tope total de 12 m)', dist: ['Hasta 3 metros', 'Hasta 1 metro', 'Hasta el 15% (1,5 m)'] },
];

const TACHO_RULES = [
  { q: '¿Cuál es el tiempo máximo de conducción ininterrumpida antes de realizar una pausa reglamentaria (Reg. CE 561/2006)?', ans: '4 horas y 30 minutos', dist: ['4 horas exactas', '5 horas', '3 horas y 30 minutos'], ref: 'Art. 7 Reg. (CE) 561/2006', plain: 'En resumen: máximo 4 h 30 min seguidas al volante antes de descansar.' },
  { q: '¿Cómo se puede fraccionar la pausa obligatoria de 45 minutos tras conducir 4 h 30 min?', ans: 'Primero 15 minutos y después 30 minutos (en ese orden)', dist: ['Primero 30 minutos y después 15 minutos', 'Tres pausas de 15 minutos', 'Cualquier combinación que sume 45 minutos'], ref: 'Art. 7 Reg. (CE) 561/2006', plain: 'En resumen: siempre en orden 15 min primero + 30 min después.' },
  { q: '¿Cuál es la conducción máxima diaria normal según el tacógrafo UE?', ans: '9 horas (ampliable a 10 h un máximo de 2 veces por semana)', dist: ['8 horas (ampliable a 9 h)', '10 horas todos los días', '11 horas con pausa doble'], ref: 'Art. 6.1 Reg. (CE) 561/2006', plain: 'En resumen: 9 h al día normalmente, o 10 h dos días por semana.' },
  { q: '¿Cuál es el límite máximo de conducción acumulada en dos semanas consecutivas?', ans: '90 horas', dist: ['100 horas', '112 horas', '80 horas'], ref: 'Art. 6.3 Reg. (CE) 561/2006', plain: 'En resumen: entre dos semanas seguidas no puedes pasar de 90 h.' },
  { q: '¿Cuál es el límite máximo de conducción en una sola semana?', ans: '56 horas', dist: ['45 horas', '60 horas', '48 horas'], ref: 'Art. 6.2 Reg. (CE) 561/2006', plain: 'En resumen: una sola semana nunca puede pasar de 56 h al volante.' },
];

export function generateParametricExam({ licenseType = 'B', count = 15, rng = Math.random, now = new Date() } = {}) {
  const generators = [];

  generators.push(() => {
    const r = pick(SPEED_RULES, rng);
    const distractors = [20, 30, 40, 45, 50, 60, 70, 80, 90, 100, 110, 120]
      .filter((n) => n !== r.max && Math.abs(n - r.max) <= 30)
      .map((n) => `${n} km/h`);
    const { options, correct_key } = buildOptions(`${r.max} km/h`, distractors, rng);
    return {
      id: `PAR-VEL-${r.max}-${Math.floor(rng() * 1e5)}`,
      license_type: licenseType,
      topic: 'velocidades',
      is_trap: r.road.includes('carril') || r.road.includes('autocaravana'),
      is_update_2026: false,
      law_ref: 'Arts. 48 y 50 RGCir',
      sign_id: null,
      question_text: `Sin señalización específica, ¿cuál es la velocidad máxima genérica de ${r.vehicle} en ${r.road}?`,
      options,
      correct_key,
      explanation: `Según los artículos 48 y 50 del Reglamento General de Circulación, ${r.vehicle} tiene un límite máximo genérico de ${r.max} km/h en ${r.road}.`,
      plain_explanation: `En resumen: ${r.vehicle} puede ir hasta ${r.max} km/h en ${r.road}.`,
      mnemonic_trick: 'Recuerda: autopista 120/100/90 · convencional 90/80 · ciudad 20/30/50.',
    };
  });

  generators.push(() => {
    const r = pick(ALCOHOL_RULES, rng);
    const { options, correct_key } = buildOptions(r.val, r.dist, rng);
    return {
      id: `PAR-ALC-${Math.floor(rng() * 1e5)}`,
      license_type: licenseType,
      topic: 'factor_humano_puntos',
      is_trap: r.driver.includes('menor'),
      is_update_2026: r.driver.includes('menor'),
      law_ref: 'Art. 20 RGCir / RDL 6/2015',
      sign_id: null,
      question_text: `¿Cuál es la tasa máxima de alcohol permitida (${r.unit}) para ${r.driver}?`,
      options,
      correct_key,
      explanation: `La normativa establece un límite de ${r.val} (${r.unit}) para ${r.driver}. Superarlo constituye infracción grave/muy grave y puede llegar a delito penal si rebasa 0,60 mg/l en aire o 1,20 g/l en sangre.`,
      plain_explanation: `En resumen: el máximo permitido para este conductor es ${r.val}.`,
      mnemonic_trick: 'Aire = la mitad de sangre. General 0,25/0,50 · Novel/Pro 0,15/0,30 · Menores 0,0.',
    };
  });

  generators.push(() => {
    const r = pick(POINTS_RULES, rng);
    const { options, correct_key } = buildOptions(`${r.pts} puntos`, r.dist.map((p) => `${p} puntos`), rng);
    return {
      id: `PAR-PTS-${r.pts}-${Math.floor(rng() * 1e5)}`,
      license_type: licenseType,
      topic: 'factor_humano_puntos',
      is_trap: false,
      is_update_2026: false,
      law_ref: 'Anexo II RDL 6/2015',
      sign_id: null,
      question_text: `Si la sanción es firme, ¿cuántos puntos se detraen por ${r.offence}?`,
      options,
      correct_key,
      explanation: `El Anexo II de la Ley de Tráfico (RDL 6/2015) sanciona esta infracción con la pérdida de ${r.pts} puntos.`,
      plain_explanation: `En resumen: esta infracción resta ${r.pts} puntos del permiso.`,
      mnemonic_trick: 'Las conductas de mayor riesgo vital (móvil en mano, drogas, sentido contrario, 1,5 m ciclistas) restan 6 puntos.',
    };
  });

  generators.push(() => {
    const r = pick(ITV_RULES, rng);
    const { options, correct_key } = buildOptions(r.ans, r.dist, rng);
    return {
      id: `PAR-ITV-${Math.floor(rng() * 1e5)}`,
      license_type: licenseType,
      topic: 'documentacion_itv_zbe',
      is_trap: false,
      is_update_2026: false,
      law_ref: 'RD 920/2017 (ITV)',
      sign_id: null,
      question_text: `¿Cuándo debe pasar la inspección técnica periódica (ITV) ${r.vehicle} ${r.age}?`,
      options,
      correct_key,
      explanation: `De acuerdo con el RD 920/2017 sobre inspección técnica de vehículos, ${r.vehicle} ${r.age} pasa ITV con frecuencia: ${r.ans.toLowerCase()}.`,
      plain_explanation: `En resumen: la ITV toca ${r.ans.toLowerCase()}.`,
      mnemonic_trick: 'Turismos: 4 años exento → cada 2 años hasta los 10 → anual a partir de los 10.',
    };
  });

  generators.push(() => {
    const r = pick(OVERHANG_RULES, rng);
    const { options, correct_key } = buildOptions(r.ans, r.dist, rng);
    return {
      id: `PAR-CAR-${Math.floor(rng() * 1e5)}`,
      license_type: licenseType,
      topic: 'maniobras_carga',
      is_trap: r.vehicle.includes('10 metros'),
      is_update_2026: false,
      law_ref: 'Art. 15 RGCir',
      sign_id: null,
      question_text: `En ${r.vehicle}, ¿cuánto puede sobresalir una ${r.type}?`,
      options,
      correct_key,
      explanation: `El artículo 15 del RGCir fija este límite de sobresaliente: ${r.ans.toLowerCase()}. Recuerda señalizarla con panel V-20.`,
      plain_explanation: `En resumen: puede sobresalir ${r.ans.toLowerCase()}.`,
      mnemonic_trick: 'Turismo: divisible 10% · indivisible 15%. Camión ≤12 m totales.',
    };
  });

  if (licenseType === 'C' || licenseType === 'C+E' || licenseType === 'CAP') {
    generators.push(() => {
      const r = pick(TACHO_RULES, rng);
      const { options, correct_key } = buildOptions(r.ans, r.dist, rng);
      return {
        id: `PAR-TG-${Math.floor(rng() * 1e5)}`,
        license_type: licenseType,
        topic: licenseType === 'CAP' ? 'cap_reglamentacion' : 'tacografo_tiempos',
        is_trap: r.q.includes('fraccionar'),
        is_update_2026: false,
        law_ref: r.ref,
        sign_id: null,
        question_text: r.q,
        options,
        correct_key,
        explanation: `${r.ans}. (${r.ref}).`,
        plain_explanation: r.plain,
        mnemonic_trick: 'Regla de oro tacógrafo: 4h30 · 15+30 · 9h (10h×2) · 56h/90h.',
      };
    });
  }

  const questions = [];
  for (let i = 0; i < count; i++) {
    const gen = generators[i % generators.length];
    questions.push(gen());
  }
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }

  return {
    id: `PARAM-${licenseType}-${now.getTime()}`,
    licenseType,
    mode: 'parametric',
    topic: null,
    title: `Práctica infinita (tablas BOE) · ${licenseType}`,
    blind: false,
    skipGlobalStats: true,
    durationSeconds: 0,
    createdAt: now.toISOString(),
    officialRule: {
      scoringType: 'errors',
      maxErrors: Math.max(1, Math.floor(count * 0.1)),
      safeMaxErrors: Math.max(0, Math.floor(count * 0.06)),
      penalty: 0,
    },
    questions,
  };
}
