export const APP_VERSION = '1.2.2';
export const DEFAULT_SCHEMA_VERSION = '2026.12.6';
export const GITHUB_REPO = 'NGR-Devs/ApruebApp';
export const GITHUB_RELEASES_API = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
export const GITHUB_RELEASES_URL = `https://github.com/${GITHUB_REPO}/releases/latest`;
export const DIRECT_APK_URL = `https://github.com/${GITHUB_REPO}/releases/latest/download/ApruebApp.apk`;
export const KOFI_URL = 'https://ko-fi.com/irvingngr';

/** @typedef {'B' | 'C' | 'C+E' | 'CAP'} LicenseType */

export const LICENSE_ORDER = /** @type {const} */ (['B', 'C', 'C+E', 'CAP']);

export const LICENSE_META = {
  B: {
    id: 'B',
    name: 'Permiso B',
    shortName: 'B',
    subtitle: 'Turismos y vehículos hasta 3.500 kg',
    file: 'questions_b.json',
    officialCount: 30,
    optionsCount: 3,
    minutes: 30,
    maxErrors: 3,
    safeMaxErrors: 2,
    penalty: 0,
    scoringType: 'errors',
    ruleSummary: '30 preguntas · 3 opciones · 30 min · máx. 3 fallos',
  },
  C: {
    id: 'C',
    name: 'Permiso C',
    shortName: 'C',
    subtitle: 'Camión rígido > 3.500 kg',
    file: 'questions_c.json',
    officialCount: 20,
    optionsCount: 3,
    minutes: 20,
    maxErrors: 2,
    safeMaxErrors: 1,
    penalty: 0,
    scoringType: 'errors',
    ruleSummary: '20 preguntas · 3 opciones · 20 min · máx. 2 fallos',
  },
  'C+E': {
    id: 'C+E',
    name: 'Permiso C+E',
    shortName: 'C+E',
    subtitle: 'Tráiler y tren de carretera',
    file: 'questions_ce.json',
    officialCount: 20,
    optionsCount: 3,
    minutes: 20,
    maxErrors: 2,
    safeMaxErrors: 1,
    penalty: 0,
    scoringType: 'errors',
    ruleSummary: '20 preguntas · 3 opciones · 20 min · máx. 2 fallos',
  },
  CAP: {
    id: 'CAP',
    name: 'CAP Mercancías',
    shortName: 'CAP',
    subtitle: 'Certificado de Aptitud Profesional',
    file: 'questions_cap.json',
    officialCount: 100,
    expressCount: 25,
    expressMinutes: 30,
    expressMinScore: 12.5,
    optionsCount: 4,
    minutes: 120,
    minScore: 50,
    safeMinScore: 65,
    penalty: 0.5,
    scoringType: 'points',
    ruleSummary: '100 preguntas (75+25) · 4 opciones · 120 min · +1 / −0,5 · ≥ 50 pts',
  },
};

export const LEVEL_META = {
  1: { label: 'Nivel 1 · Fundamentos', desc: 'Empieza aquí: lenguaje vial, señales y normas base.' },
  2: { label: 'Nivel 2 · Circulación diaria', desc: 'Velocidades, alumbrado, carriles y distancias.' },
  3: { label: 'Nivel 3 · Maniobras y seguridad', desc: 'Carga, factor humano, puntos, mecánica y asistentes.' },
  4: { label: 'Nivel 4 · Novedades 2026 y examen', desc: 'Cambios recientes y práctica final de simulacros.' },
};

export const TOPICS_BY_LICENSE = {
  B: [
    {
      id: 'documentacion_itv_zbe',
      label: 'Documentación, ITV, seguro y ZBE',
      shortLabel: 'ITV y ZBE',
      weight: 0.05,
      level: 1,
      icon: 'doc',
      shortDesc: 'Qué papeles, seguro, ITV y etiquetas necesitas desde el día 1.',
    },
    {
      id: 'senales_prioridades',
      label: 'Señales (RD 465/2025) y prioridades',
      shortLabel: 'Señales',
      weight: 0.15,
      level: 1,
      icon: 'sign',
      shortDesc: 'Quién pasa primero y qué significa cada señal vertical y marca vial.',
    },
    {
      id: 'velocidades',
      label: 'Velocidades y límites por vía',
      shortLabel: 'Velocidades',
      weight: 0.2,
      level: 2,
      icon: 'speed',
      shortDesc: 'Límites en ciudad, travesías, convencionales y autopistas.',
    },
    {
      id: 'alumbrado_visibilidad',
      label: 'Alumbrado y visibilidad',
      shortLabel: 'Alumbrado',
      weight: 0.1,
      level: 2,
      icon: 'headlight',
      shortDesc: 'Qué luces poner de noche, con niebla, lluvia o en túneles.',
    },
    {
      id: 'carriles_especiales',
      label: 'Carriles especiales y uso de la vía',
      shortLabel: 'Carriles',
      weight: 0.1,
      level: 2,
      icon: 'road',
      shortDesc: 'VAO, reversibles, adicionales y uso del arcén.',
    },
    {
      id: 'maniobras_carga',
      label: 'Maniobras, carga y remolques',
      shortLabel: 'Maniobras',
      weight: 0.15,
      level: 3,
      icon: 'car',
      shortDesc: 'Adelantamientos, marcha atrás, parada, carga y remolques B/B96.',
    },
    {
      id: 'factor_humano_puntos',
      label: 'Factor humano, alcohol y puntos',
      shortLabel: 'Factor humano',
      weight: 0.1,
      level: 3,
      icon: 'star',
      shortDesc: 'Cómo funciona el carnet por puntos, tasas de alcohol y reflejos.',
    },
    {
      id: 'adas_seguridad',
      label: 'Sistemas ADAS y seguridad',
      shortLabel: 'ADAS',
      weight: 0.05,
      level: 3,
      icon: 'radar',
      shortDesc: 'Asistentes modernos del coche (avisan vs. intervienen) y sillitas.',
    },
    {
      id: 'vulnerables_2026',
      label: 'Usuarios vulnerables y reforma 2026',
      shortLabel: 'Novedades 2026',
      weight: 0.1,
      level: 4,
      icon: 'bike',
      shortDesc: 'RD 518/2026, ciclistas, patinetes (VMP), motos y pasillo de emergencia.',
    },
  ],
  C: [
    {
      id: 'masas_dimensiones_c',
      label: 'Masas, dimensiones y permisos',
      shortLabel: 'Masas',
      weight: 0.2,
      level: 1,
      icon: 'truck',
      shortDesc: 'MMA, MMTA, medidas máximas de camión rígido y placa V-6.',
    },
    {
      id: 'velocidades_circulacion_c',
      label: 'Velocidades, ADR y distancias',
      shortLabel: 'Velocidades C',
      weight: 0.2,
      level: 2,
      icon: 'speed',
      shortDesc: 'Límites 90/80, −10 km/h con ADR y distancias en túneles.',
    },
    {
      id: 'tacografo_tiempos',
      label: 'Tacógrafo y tiempos (CE 561/2006)',
      shortLabel: 'Tacógrafo',
      weight: 0.25,
      level: 2,
      icon: 'clock',
      shortDesc: 'Pausas de 45 min (15+30), 9/10 h diarias y descansos.',
    },
    {
      id: 'mecanica_itv_seguridad_c',
      label: 'Mecánica, ITV y maniobras G-I-K',
      shortLabel: 'Mecánica / ITV',
      weight: 0.2,
      level: 3,
      icon: 'wrench',
      shortDesc: 'Ralentizadores, AdBlue, ITV semestral y pista C.',
    },
    {
      id: 'estiba_carga_c',
      label: 'Estiba y sujeción de carga',
      shortLabel: 'Estiba',
      weight: 0.15,
      level: 3,
      icon: 'box',
      shortDesc: 'Regla 80-50-50, centro de gravedad y efecto ola.',
    },
  ],
  'C+E': [
    {
      id: 'dimensiones_circulacion_ce',
      label: 'Dimensiones y circulación C+E',
      shortLabel: 'Dimensiones',
      weight: 0.25,
      level: 1,
      icon: 'trailer',
      shortDesc: '16,50 m articulado, 18,75 m tren y giro en corona.',
    },
    {
      id: 'enganche_desenganche',
      label: 'Enganche y desenganche (M)',
      shortLabel: 'Enganche (M)',
      weight: 0.25,
      level: 2,
      icon: 'link',
      shortDesc: 'Orden seguro de patas, manguera roja/amarilla y quinta rueda.',
    },
    {
      id: 'frenos_neumaticos_seguridad',
      label: 'Frenos neumáticos y EBS/RSP',
      shortLabel: 'Frenos',
      weight: 0.25,
      level: 2,
      icon: 'disc',
      shortDesc: 'Circuitos de aire, secador, cilindros de muelle y antivuelco.',
    },
    {
      id: 'estabilidad_maniobras_ce',
      label: 'Estabilidad, tijera y maniobras',
      shortLabel: 'Estabilidad',
      weight: 0.25,
      level: 3,
      icon: 'alert',
      shortDesc: 'Prevención del efecto tijera, balanceo y marcha atrás.',
    },
  ],
  CAP: [
    {
      id: 'cap_reglamentacion',
      label: 'Reglamentación, tacógrafo y renovación',
      shortLabel: 'Reglamentación',
      weight: 0.25,
      level: 1,
      icon: 'doc',
      shortDesc: 'Código 95, renovación 35 h/5 años, CE 561/2006 y controles.',
    },
    {
      id: 'cap_conduccion_racional',
      label: 'Conducción racional y eficiencia',
      shortLabel: 'Conducción',
      weight: 0.25,
      level: 2,
      icon: 'leaf',
      shortDesc: 'Zona verde, par motor, ralentizadores y ahorro de carburante.',
    },
    {
      id: 'cap_seguridad_salud',
      label: 'Seguridad vial, salud y emergencias',
      shortLabel: 'Seguridad y salud',
      weight: 0.25,
      level: 2,
      icon: 'heart',
      shortDesc: 'Ergonomía, sueño, primeros auxilios RCP/PLS y fuegos.',
    },
    {
      id: 'cap_mercancias_especifico',
      label: 'Específico mercancías (CMR/ADR/ATP)',
      shortLabel: 'Mercancías',
      weight: 0.25,
      level: 3,
      icon: 'box',
      shortDesc: 'Carta de porte CMR, cabotaje, frío ATP y paneles ADR.',
    },
  ],
};

export function getTopicLabel(licenseType, topicId) {
  if (topicId === 'senales_visuales') return 'Señales de tráfico (RD 465/2025)';
  const list = TOPICS_BY_LICENSE[licenseType] || [];
  return list.find((t) => t.id === topicId)?.label || topicId;
}

/**
 * Recommends the single best next learning step ordered strictly by level 1 -> 4.
 */
export function getRecommendedStep({ readiness, licenseType }) {
  const topics = TOPICS_BY_LICENSE[licenseType] || [];
  const ordered = topics.slice().sort((a, b) => (a.level || 1) - (b.level || 1));
  const statById = new Map((readiness.topicStats || []).map((t) => [t.id, t]));

  for (const t of ordered) {
    const st = statById.get(t.id);
    if (!st || st.attempts === 0) {
      return {
        type: 'topic',
        topicId: t.id,
        level: t.level || 1,
        title: `Empieza por: ${t.shortLabel}`,
        reason: `Nivel ${t.level || 1} aún sin explorar. ${t.shortDesc}`,
        cta: 'Estudiar bloque',
      };
    }
    if (st.accuracyPct < 88) {
      return {
        type: 'topic',
        topicId: t.id,
        level: t.level || 1,
        title: `Refuerza: ${t.shortLabel} (${st.accuracyPct}%)`,
        reason: `Sube este bloque de Nivel ${t.level || 1} hasta el 88% antes de avanzar.`,
        cta: 'Repasar bloque',
      };
    }
  }

  return {
    type: 'official',
    level: 4,
    title: '¡Listo para simular examen oficial!',
    reason: `Todos tus bloques superan el 88%. Encadena ${readiness.streakTarget} simulacros ciegos.`,
    cta: 'Hacer simulacro',
  };
}

export const READINESS_THRESHOLDS = {
  coveragePct: 95,
  officialStreak: 10,
  trapAccuracyPct: 95,
  minTopicAccuracyPct: 88,
};
