import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const SCHEMA_VERSION = '2026.12.3';
const RELEASE_DATE = '2026-12-30';
const REPO = 'NGR-Devs/ApruebApp';

const BANK_FILES = [
  { key: 'B', file: 'questions_b.json' },
  { key: 'C', file: 'questions_c.json' },
  { key: 'C+E', file: 'questions_ce.json' },
  { key: 'CAP', file: 'questions_cap.json' },
];

const dataDir = path.resolve(process.cwd(), 'public', 'data');
const assets = {};
let totalQuestions = 0;

for (const entry of BANK_FILES) {
  const fullPath = path.join(dataDir, entry.file);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing question bank file: ${fullPath}`);
  }
  const raw = fs.readFileSync(fullPath);
  const parsed = JSON.parse(raw.toString('utf8'));
  const sha256 = crypto.createHash('sha256').update(raw).digest('hex');
  assets[entry.key] = {
    file: entry.file,
    sha256,
    bytes: raw.length,
    count: Array.isArray(parsed) ? parsed.length : 0,
  };
  totalQuestions += assets[entry.key].count;
}

const signsFile = 'senales_espana_2025.json';
const signsPath = path.join(dataDir, signsFile);
let signsMeta = null;
if (fs.existsSync(signsPath)) {
  const raw = fs.readFileSync(signsPath);
  const parsed = JSON.parse(raw.toString('utf8'));
  signsMeta = {
    file: signsFile,
    sha256: crypto.createHash('sha256').update(raw).digest('hex'),
    bytes: raw.length,
    count: Array.isArray(parsed) ? parsed.length : 0,
  };
}

const manifest = {
  schema_version: SCHEMA_VERSION,
  release_date: RELEASE_DATE,
  repo: REPO,
  total_questions: totalQuestions,
  total_signs: signsMeta ? signsMeta.count : 0,
  disclaimer:
    'Banco propio original basado en normativa vigente (RDL 6/2015, RD 1428/2003, RD 465/2025, RD 518/2026, RD 818/2009, Reg. CE 561/2006). No afiliado a la DGT.',
  assets,
  ...(signsMeta ? { signs: signsMeta } : {}),
};

const outPath = path.join(dataDir, 'manifest.json');
fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log(
  `Generated ${outPath} (${totalQuestions} questions, ${manifest.total_signs} signs, v${SCHEMA_VERSION})`
);
