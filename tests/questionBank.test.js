import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const DATA_DIR = path.resolve(process.cwd(), 'public', 'data');
const manifest = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'manifest.json'), 'utf8'));

describe('Question banks & manifest integrity', () => {
  const specs = [
    { key: 'B', file: 'questions_b.json', optionsCount: 3, minCount: 120 },
    { key: 'C', file: 'questions_c.json', optionsCount: 3, minCount: 40 },
    { key: 'C+E', file: 'questions_ce.json', optionsCount: 3, minCount: 36 },
    { key: 'CAP', file: 'questions_cap.json', optionsCount: 4, minCount: 100 },
  ];

  it('has unique IDs, valid schema, zero forbidden refs, and exact SHA-256 hashes', () => {
    const seen = new Set();
    for (const s of specs) {
      const raw = fs.readFileSync(path.join(DATA_DIR, s.file));
      const text = raw.toString('utf8');
      expect(text).not.toMatch(/apruebaconigor/i);
      const sha = crypto.createHash('sha256').update(raw).digest('hex');
      expect(manifest.assets[s.key].sha256).toBe(sha);

      const list = JSON.parse(text);
      expect(list.length).toBeGreaterThanOrEqual(s.minCount);
      expect(manifest.assets[s.key].count).toBe(list.length);

      for (const q of list) {
        expect(seen.has(q.id)).toBe(false);
        seen.add(q.id);
        expect(q.license_type).toBe(s.key);
        expect(q.options.length).toBe(s.optionsCount);
        expect(q.options.some((o) => o.key === q.correct_key)).toBe(true);
        expect(q.explanation.length).toBeGreaterThan(15);
        expect(q.mnemonic_trick.length).toBeGreaterThan(8);
      }
    }
  });

  it('includes corrected Q1 (alcohol) and Q8 (10m truck load max 12m) in B bank', () => {
    const b = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'questions_b.json'), 'utf8'));
    const alcoholQ = b.find((q) => q.id === 'B-FHP-001');
    expect(alcoholQ).toBeTruthy();
    const correctAlc = alcoholQ.options.find((o) => o.key === alcoholQ.correct_key).text;
    expect(correctAlc).toMatch(/todos los conductores/i);
    expect(correctAlc).toMatch(/peatones/i);

    const loadQ = b.find((q) => q.id === 'B-MAN-001');
    expect(loadQ).toBeTruthy();
    const correctLoad = loadQ.options.find((o) => o.key === loadQ.correct_key).text;
    expect(correctLoad).toMatch(/2 m por delante y 3 m por detrás/i);
    expect(correctLoad).toMatch(/12 m/i);
  });

  it('splits CAP into exactly 75 common and 25 specific questions', () => {
    const cap = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'questions_cap.json'), 'utf8'));
    const specific = cap.filter((q) => q.topic === 'cap_mercancias_especifico').length;
    expect(cap.length - specific).toBe(75);
    expect(specific).toBe(25);
  });

  it('includes CAP renewal question (35 h every 5 years)', () => {
    const cap = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'questions_cap.json'), 'utf8'));
    const renewal = cap.find((q) => /35 horas/i.test(q.options.map((o) => o.text).join(' ')));
    expect(renewal).toBeTruthy();
  });
});
