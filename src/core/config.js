export const APP_VERSION = '1.0.0';
export const DEFAULT_SCHEMA_VERSION = '2026.12.1';
export const GITHUB_REPO = 'NGR-Devs/ApruebApp';
export const GITHUB_RELEASES_API = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
export const GITHUB_RELEASES_URL = `https://github.com/${GITHUB_REPO}/releases/latest`;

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

export const TOPICS_BY_LICENSE = {
  B: [
    { id: 'velocidades', label: 'Velocidades y límites', shortLabel: 'Velocidades', weight: 0.2 },
    { id: 'senales_prioridades', label: 'Señales y prioridades', shortLabel: 'Señales', weight: 0.15 },
    { id: 'alumbrado_visibilidad', label: 'Alumbrado y visibilidad', shortLabel: 'Alumbrado', weight: 0.1 },
    { id: 'carriles_especiales', label: 'Carriles especiales', shortLabel: 'Carriles', weight: 0.1 },
    { id: 'maniobras_carga', label: 'Maniobras, carga y remolques', shortLabel: 'Maniobras', weight: 0.15 },
    { id: 'factor_humano_puntos', label: 'Factor humano, alcohol y puntos', shortLabel: 'Factor humano', weight: 0.1 },
    { id: 'adas_seguridad', label: 'Sistemas ADAS y seguridad', shortLabel: 'ADAS', weight: 0.05 },
    { id: 'vulnerables_2026', label: 'Vulnerables y novedades 2026', shortLabel: 'Novedades 2026', weight: 0.1 },
    { id: 'documentacion_itv_zbe', label: 'ITV, seguro, ZBE y carnet digital', shortLabel: 'ITV y ZBE', weight: 0.05 },
  ],
  C: [
    { id: 'masas_dimensiones_c', label: 'Masas, dimensiones y permisos', shortLabel: 'Masas', weight: 0.2 },
    { id: 'tacografo_tiempos', label: 'Tacógrafo y tiempos (CE 561/2006)', shortLabel: 'Tacógrafo', weight: 0.25 },
    { id: 'velocidades_circulacion_c', label: 'Velocidades, ADR y distancias', shortLabel: 'Velocidades C', weight: 0.2 },
    { id: 'mecanica_itv_seguridad_c', label: 'Mecánica, ITV y maniobras G-I-K', shortLabel: 'Mecánica / ITV', weight: 0.2 },
    { id: 'estiba_carga_c', label: 'Estiba y sujeción de carga', shortLabel: 'Estiba', weight: 0.15 },
  ],
  'C+E': [
    { id: 'enganche_desenganche', label: 'Enganche y desenganche (M)', shortLabel: 'Enganche (M)', weight: 0.25 },
    { id: 'frenos_neumaticos_seguridad', label: 'Frenos neumáticos y EBS/RSP', shortLabel: 'Frenos', weight: 0.25 },
    { id: 'dimensiones_circulacion_ce', label: 'Dimensiones y circulación C+E', shortLabel: 'Dimensiones', weight: 0.25 },
    { id: 'estabilidad_maniobras_ce', label: 'Estabilidad, tijera y maniobras', shortLabel: 'Estabilidad', weight: 0.25 },
  ],
  CAP: [
    { id: 'cap_conduccion_racional', label: 'Conducción racional y eficiencia', shortLabel: 'Conducción', weight: 0.25 },
    { id: 'cap_reglamentacion', label: 'Reglamentación, tacógrafo y renovación', shortLabel: 'Reglamentación', weight: 0.25 },
    { id: 'cap_seguridad_salud', label: 'Seguridad vial, salud y emergencias', shortLabel: 'Seguridad y salud', weight: 0.25 },
    { id: 'cap_mercancias_especifico', label: 'Específico mercancías (CMR/ADR/ATP)', shortLabel: 'Mercancías', weight: 0.25 },
  ],
};

export function getTopicLabel(licenseType, topicId) {
  const list = TOPICS_BY_LICENSE[licenseType] || [];
  return list.find((t) => t.id === topicId)?.label || topicId;
}

export const READINESS_THRESHOLDS = {
  coveragePct: 95,
  officialStreak: 10,
  trapAccuracyPct: 95,
  minTopicAccuracyPct: 88,
};
