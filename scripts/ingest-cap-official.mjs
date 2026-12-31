#!/usr/bin/env node
/**
 * Ingesta del banco público oficial de preguntas CAP Mercancías
 * (Ministerio de Transportes y Movilidad Sostenible de España).
 *
 * Uso:
 *   node scripts/ingest-cap-official.mjs <ruta-csv-o-json> [--merge]
 *
 * Formatos soportados:
 *   - JSON: array de objetos con campos flexibles:
 *       enunciado/question/pregunta, opcion_a/a, opcion_b/b, opcion_c/c, opcion_d/d,
 *       correcta/correct/answer (A/B/C/D o 1/2/3/4), materia/topic, referencia/law_ref
 *   - CSV/TSV (delimitado por ';' o ',' o '\t') con cabecera en la primera línea.
 *
 * Tras ejecutar la ingesta:
 *   npm run build:manifest && npm run validate:data
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT_FILE = path.join(ROOT, 'public', 'data', 'questions_cap.json');

const args = process.argv.slice(2);
const inputPath = args.find((a) => !a.startsWith('--'));
const shouldMerge = args.includes('--merge');

if (!inputPath) {
  console.log(`Uso: node scripts/ingest-cap-official.mjs <ruta-csv-o-json> [--merge]

Fuente oficial pública (España):
  Ministerio de Transportes y Movilidad Sostenible -> Banco de preguntas CAP
  (Formación continua / cualificación inicial - Comunes y Específicas Mercancías)

Al terminar ejecuta:
  npm run build:manifest && npm run validate:data`);
  process.exit(0);
}

function mapCapTopic(rawTopic = '') {
  const s = String(rawTopic).toLowerCase();
  if (s.includes('tac') || s.includes('561') || s.includes('regla') || s.includes('jornada') || s.includes('permis')) {
    return 'cap_reglamentacion';
  }
  if (s.includes('racion') || s.includes('efici') || s.includes('fren') || s.includes('motor') || s.includes('par')) {
    return 'cap_conduccion_racional';
  }
  if (s.includes('segur') || s.includes('salud') || s.includes('auxil') || s.includes('emerg') || s.includes('riesg')) {
    return 'cap_seguridad_salud';
  }
  return 'cap_mercancias_especifico';
}

function normalizeCorrectKey(raw) {
  const s = String(raw || '').trim().toUpperCase();
  if (['A', 'B', 'C', 'D'].includes(s)) return s;
  if (s === '1') return 'A';
  if (s === '2') return 'B';
  if (s === '3') return 'C';
  if (s === '4') return 'D';
  return null;
}

function parseDelimited(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const headerLine = lines[0];
  const sep = headerLine.includes(';') ? ';' : headerLine.includes('\t') ? '\t' : ',';
  const splitLine = (line) => line.split(sep).map((c) => c.trim().replace(/^"|"$/g, '').replace(/""/g, '"'));
  const headers = splitLine(headerLine).map((h) => h.toLowerCase());
  return lines.slice(1).map((line) => {
    const cols = splitLine(line);
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = cols[i] ?? '';
    });
    return obj;
  });
}

const rawText = fs.readFileSync(path.resolve(inputPath), 'utf8');
const rawRows = inputPath.toLowerCase().endsWith('.json') ? JSON.parse(rawText) : parseDelimited(rawText);

if (!Array.isArray(rawRows)) {
  console.error('Error: el archivo de entrada no contiene un array válido.');
  process.exit(1);
}

const existing = shouldMerge && fs.existsSync(OUT_FILE)
  ? JSON.parse(fs.readFileSync(OUT_FILE, 'utf8'))
  : [];

const seenTexts = new Set(existing.map((q) => q.question_text.trim().toLowerCase()));
const result = [...existing];
let counter = existing.length + 1;
let added = 0;

for (const row of rawRows) {
  const qText = String(row.question_text || row.enunciado || row.pregunta || row.question || '').trim();
  const a = String(row.opcion_a || row.a || row.opt_a || '').trim();
  const b = String(row.opcion_b || row.b || row.opt_b || '').trim();
  const c = String(row.opcion_c || row.c || row.opt_c || '').trim();
  const d = String(row.opcion_d || row.d || row.opt_d || '').trim();
  const correctKey = normalizeCorrectKey(row.correct_key || row.correcta || row.correct || row.answer || row.respuesta);

  if (!qText || !a || !b || !c || !d || !correctKey) continue;
  const dedupKey = qText.toLowerCase();
  if (seenTexts.has(dedupKey)) continue;
  seenTexts.add(dedupKey);

  result.push({
    id: `CAP-OF-${String(counter).padStart(4, '0')}`,
    license_type: 'CAP',
    topic: mapCapTopic(row.topic || row.materia || row.bloque || ''),
    is_trap: false,
    is_update_2026: false,
    law_ref: String(row.law_ref || row.referencia || 'Banco público oficial CAP · Ministerio de Transportes').trim(),
    sign_id: null,
    question_text: qText,
    options: [
      { key: 'A', text: a },
      { key: 'B', text: b },
      { key: 'C', text: c },
      { key: 'D', text: d },
    ],
    correct_key: correctKey,
    explanation: String(row.explanation || row.explicacion || `Respuesta correcta: ${correctKey}. Referencia oficial CAP Mercancías.`).trim(),
    mnemonic_trick: 'Recuerda la regla del examen CAP: +1 acierto, −0,5 fallo, 0 en blanco.',
    content_version: '2026.12.5',
  });
  counter++;
  added++;
}

fs.writeFileSync(OUT_FILE, JSON.stringify(result, null, 2) + '\n', 'utf8');
console.log(`Ingesta CAP completada: +${added} nuevas preguntas (total: ${result.length}).`);
console.log('Ejecuta ahora: npm run build:manifest && npm run validate:data');
