import { describe, expect, it } from 'vitest';
import {
  GLOSSARY,
  enrichGlossaryTerms,
  filterGlossary,
  findGlossaryEntry,
  normalizeSearchText,
} from '../src/data/glossary.js';

describe('glossary', () => {
  it('contains 45+ unique terms including Permiso por puntos, MMA, VMP and RD 465/2025', () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(45);
    expect(findGlossaryEntry('MMA')?.fullName).toMatch(/Masa Máxima Autorizada/i);
    expect(findGlossaryEntry('VMP')?.shortDef).toMatch(/patinete/i);
    expect(findGlossaryEntry('RD 465/2025')?.shortDef).toMatch(/BOE-A-2025-12199/);
    expect(findGlossaryEntry('Permiso por puntos')?.shortDef).toMatch(/saldo de puntos/i);
  });

  it('safely escapes HTML and wraps first occurrence of known acronyms as clickable buttons', () => {
    const out = enrichGlossaryTerms('El <script> MMA máximo y otra MMA con VMP.');
    expect(out).not.toContain('<script>');
    expect(out).toContain('&lt;script&gt;');
    expect(out).toContain('data-term="MMA"');
    expect(out).toContain('data-term="VMP"');
    // Only first occurrence of MMA wrapped
    expect((out.match(/data-term="MMA"/g) || []).length).toBe(1);
  });

  it('normalizes diacritics and case for search', () => {
    expect(normalizeSearchText('  Tráfico · Camión / Neumático — Hollín  ')).toBe(
      'trafico · camion / neumatico — hollin'
    );
  });

  it('filters across acronyms, fullName, shortDef, example, and category accent-insensitively', () => {
    expect(filterGlossary('').length).toBe(GLOSSARY.length);
    expect(filterGlossary('   ').length).toBe(GLOSSARY.length);

    expect(filterGlossary('MMA').some((g) => g.term === 'MMA')).toBe(true);
    expect(filterGlossary('masa maxima').some((g) => g.term === 'MMA')).toBe(true);
    expect(filterGlossary('trafico').some((g) => g.term === 'DGT')).toBe(true);
    expect(filterGlossary('camion').some((g) => g.term === 'EBS')).toBe(true);
    expect(filterGlossary('neumatico').some((g) => g.term === 'TPMS')).toBe(true);
    expect(filterGlossary('hollin').some((g) => g.term === 'DPF')).toBe(true);

    // Description & example matches
    expect(filterGlossary('caja negra').some((g) => g.term === 'EDR')).toBe(true);
    expect(filterGlossary('13889').some((g) => g.term === 'BOE')).toBe(true);

    // Multi-word across fields
    expect(filterGlossary('patinete casco').some((g) => g.term === 'VMP')).toBe(true);
    expect(filterGlossary('baliza techo').some((g) => g.term === 'V-16')).toBe(true);

    // No match
    expect(filterGlossary('xyznonexistentterm999')).toEqual([]);
  });
});
