import { describe, expect, it } from 'vitest';
import { GLOSSARY, enrichGlossaryTerms, findGlossaryEntry } from '../src/data/glossary.js';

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
});
