import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const EXPECTED_SPECS = [
  { key: 'B', file: 'questions_b.json', optionsCount: 3, minCount: 120 },
  { key: 'C', file: 'questions_c.json', optionsCount: 3, minCount: 40 },
  { key: 'C+E', file: 'questions_ce.json', optionsCount: 3, minCount: 36 },
  { key: 'CAP', file: 'questions_cap.json', optionsCount: 4, minCount: 100 },
];

const FORBIDDEN_PATTERNS = [/apruebaconigor/i, /@apruebaconigor/i, /autoescuela\s+gala/i, /autoescuela\s+g[oó]ngora/i];

const VALID_TOPICS = {
  B: new Set([
    'velocidades',
    'senales_prioridades',
    'alumbrado_visibilidad',
    'carriles_especiales',
    'maniobras_carga',
    'factor_humano_puntos',
    'adas_seguridad',
    'vulnerables_2026',
    'documentacion_itv_zbe',
  ]),
  C: new Set([
    'masas_dimensiones_c',
    'tacografo_tiempos',
    'velocidades_circulacion_c',
    'mecanica_itv_seguridad_c',
    'estiba_carga_c',
  ]),
  'C+E': new Set([
    'enganche_desenganche',
    'frenos_neumaticos_seguridad',
    'dimensiones_circulacion_ce',
    'estabilidad_maniobras_ce',
  ]),
  CAP: new Set([
    'cap_conduccion_racional',
    'cap_reglamentacion',
    'cap_seguridad_salud',
    'cap_mercancias_especifico',
  ]),
};

const dataDir = path.resolve(process.cwd(), 'public', 'data');
const manifestPath = path.join(dataDir, 'manifest.json');
const errors = [];

if (!fs.existsSync(manifestPath)) {
  console.error('ERROR: manifest.json missing. Run npm run build:manifest first.');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const seenIds = new Set();

for (const spec of EXPECTED_SPECS) {
  const fullPath = path.join(dataDir, spec.file);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing ${spec.file}`);
    continue;
  }
  const raw = fs.readFileSync(fullPath);
  const text = raw.toString('utf8');
  for (const pat of FORBIDDEN_PATTERNS) {
    if (pat.test(text)) {
      errors.push(`${spec.file} contains forbidden pattern ${pat}`);
    }
  }
  const sha = crypto.createHash('sha256').update(raw).digest('hex');
  const assetMeta = manifest.assets?.[spec.key];
  if (!assetMeta) {
    errors.push(`manifest.json missing asset entry for ${spec.key}`);
  } else if (assetMeta.sha256 !== sha) {
    errors.push(`${spec.file} SHA-256 mismatch with manifest.json`);
  }

  let items;
  try {
    items = JSON.parse(text);
  } catch (e) {
    errors.push(`${spec.file} invalid JSON: ${e.message}`);
    continue;
  }
  if (!Array.isArray(items)) {
    errors.push(`${spec.file} must be a JSON array`);
    continue;
  }
  if (items.length < spec.minCount) {
    errors.push(`${spec.file} has ${items.length} questions, expected at least ${spec.minCount}`);
  }
  if (assetMeta && assetMeta.count !== items.length) {
    errors.push(`${spec.file} count (${items.length}) does not match manifest (${assetMeta.count})`);
  }

  const expectedKeys = spec.optionsCount === 4 ? ['A', 'B', 'C', 'D'] : ['A', 'B', 'C'];
  for (let i = 0; i < items.length; i++) {
    const q = items[i];
    const ctx = `${spec.file}[${i}] (${q?.id || 'no-id'})`;
    if (!q.id || typeof q.id !== 'string') errors.push(`${ctx}: invalid id`);
    else if (seenIds.has(q.id)) errors.push(`${ctx}: duplicate id ${q.id}`);
    else seenIds.add(q.id);

    if (q.license_type !== spec.key) errors.push(`${ctx}: license_type=${q.license_type}, expected ${spec.key}`);
    if (!VALID_TOPICS[spec.key].has(q.topic)) errors.push(`${ctx}: unknown topic ${q.topic}`);
    if (typeof q.is_trap !== 'boolean') errors.push(`${ctx}: is_trap must be boolean`);
    if (typeof q.is_update_2026 !== 'boolean') errors.push(`${ctx}: is_update_2026 must be boolean`);
    if (!q.law_ref || typeof q.law_ref !== 'string') errors.push(`${ctx}: missing law_ref`);
    if (!q.question_text || q.question_text.trim().length < 12) errors.push(`${ctx}: question_text too short`);
    if (!Array.isArray(q.options) || q.options.length !== spec.optionsCount) {
      errors.push(`${ctx}: must have exactly ${spec.optionsCount} options`);
    } else {
      for (let j = 0; j < spec.optionsCount; j++) {
        if (q.options[j]?.key !== expectedKeys[j]) {
          errors.push(`${ctx}: option ${j} key must be ${expectedKeys[j]}`);
        }
        if (!q.options[j]?.text || typeof q.options[j].text !== 'string') {
          errors.push(`${ctx}: option ${j} missing text`);
        }
      }
    }
    if (!expectedKeys.includes(q.correct_key)) errors.push(`${ctx}: invalid correct_key ${q.correct_key}`);
    if (!q.explanation || q.explanation.trim().length < 15) errors.push(`${ctx}: explanation too short`);
    if (!q.mnemonic_trick || q.mnemonic_trick.trim().length < 8) errors.push(`${ctx}: mnemonic_trick too short`);
    if (!q.content_version) errors.push(`${ctx}: missing content_version`);
  }

  if (spec.key === 'B') {
    const traps = items.filter((q) => q.is_trap).length;
    const upd = items.filter((q) => q.is_update_2026).length;
    if (traps < 35) errors.push(`questions_b.json has ${traps} trap questions, expected >= 35`);
    if (upd < 18) errors.push(`questions_b.json has ${upd} 2026 update questions, expected >= 18`);
  }
  if (spec.key === 'CAP') {
    const specCount = items.filter((q) => q.topic === 'cap_mercancias_especifico').length;
    const commonCount = items.length - specCount;
    if (commonCount !== 75 || specCount !== 25) {
      errors.push(`questions_cap.json must split 75 common + 25 specific (got ${commonCount} + ${specCount})`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log(`All question banks validated successfully (${seenIds.size} unique questions).`);
