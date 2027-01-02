import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const DATA_DIR = path.resolve(process.cwd(), 'public', 'data');
const manifest = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'manifest.json'), 'utf8'));

function normText(s) {
  return String(s || '').trim().toLowerCase().replace(/\.$/, '');
}

describe('RD 465/2025 Spanish traffic signs catalog', () => {
  it('matches manifest SHA-256 and contains >= 300 signs with clear explanations', () => {
    const raw = fs.readFileSync(path.join(DATA_DIR, 'senales_espana_2025.json'));
    const sha = crypto.createHash('sha256').update(raw).digest('hex');
    expect(manifest.signs.sha256).toBe(sha);

    const signs = JSON.parse(raw.toString('utf8'));
    expect(Array.isArray(signs)).toBe(true);
    expect(signs.length).toBeGreaterThanOrEqual(300);
    expect(manifest.signs.count).toBe(signs.length);

    const seen = new Set();
    let new2025 = 0;
    for (const s of signs) {
      expect(seen.has(s.codigo)).toBe(false);
      seen.add(s.codigo);
      expect(s.imagen).toMatch(/^svg\/.+\.svg$/);
      expect(s.descripcion.trim().length, `${s.codigo} description too short`).toBeGreaterThanOrEqual(35);
      expect(normText(s.descripcion), `${s.codigo} description duplicates nombre`).not.toBe(normText(s.nombre));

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

  it('includes key user-reported and previously mislabeled/missing signs accurately', () => {
    const signs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'senales_espana_2025.json'), 'utf8'));
    const byCode = new Map(signs.map((s) => [s.codigo, s]));

    expect(byCode.get('P-16a')?.nombre).toMatch(/bajada/i);
    expect(byCode.get('P-16b')?.nombre).toMatch(/subida/i);
    expect(byCode.get('R-308e')?.descripcion).toMatch(/parada/i);
    expect(byCode.get('R-407b')?.nombre).toMatch(/ciclomotores/i);
    expect(byCode.get('R-410')?.nombre).toMatch(/peatones/i);
    for (const code of ['S-50d', 'S-68', 'S-117', 'S-121', 'S-574']) {
      expect(byCode.has(code), `missing ${code}`).toBe(true);
    }
  });
});
