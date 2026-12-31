import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const DATA_DIR = path.resolve(process.cwd(), 'public', 'data');
const manifest = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'manifest.json'), 'utf8'));

describe('RD 465/2025 Spanish traffic signs catalog', () => {
  it('matches manifest SHA-256 and contains >= 100 signs with RD 465/2025 entries', () => {
    const raw = fs.readFileSync(path.join(DATA_DIR, 'senales_espana_2025.json'));
    const sha = crypto.createHash('sha256').update(raw).digest('hex');
    expect(manifest.signs.sha256).toBe(sha);

    const signs = JSON.parse(raw.toString('utf8'));
    expect(Array.isArray(signs)).toBe(true);
    expect(signs.length).toBeGreaterThanOrEqual(100);
    expect(manifest.signs.count).toBe(signs.length);

    const seen = new Set();
    let new2025 = 0;
    for (const s of signs) {
      expect(seen.has(s.codigo)).toBe(false);
      seen.add(s.codigo);
      expect(s.imagen).toMatch(/^svg\/.+\.svg$/);
      const svgPath = path.join(DATA_DIR, s.imagen);
      expect(fs.existsSync(svgPath)).toBe(true);
      const svgContent = fs.readFileSync(svgPath, 'utf8').trim();
      expect(svgContent, `${s.codigo} should start with <svg`).toMatch(/^<svg\b/i);
      expect(svgContent, `${s.codigo} should end with </svg>`).toMatch(/<\/svg>$/i);
      expect(svgContent, `${s.codigo} missing xmlns`).toContain('xmlns="http://www.w3.org/2000/svg"');
      expect(svgContent, `${s.codigo} missing viewBox`).toMatch(/\bviewBox\s*=/i);
      expect(svgContent, `${s.codigo} has entity/DOCTYPE`).not.toMatch(/<!ENTITY|\]>|&ns_/i);
      expect(svgContent, `${s.codigo} has <script>`).not.toMatch(/<script\b/i);
      expect(svgContent, `${s.codigo} has <image>`).not.toMatch(/<image\b/i);
      expect(svgContent, `${s.codigo} has unbound editor tag`).not.toMatch(/<\/?(?:sodipodi|inkscape):/i);
      if (s.es_nueva_2025) new2025 += 1;
    }
    expect(new2025).toBeGreaterThanOrEqual(15);
  });
});
