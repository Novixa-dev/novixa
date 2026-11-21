import { describe, it, expect } from 'vitest';
import { INSIGHTS } from '../src/content/insights';

/** Structure of one language's article: heading / list / paragraph per block. */
function shape(blocks: string[]): string[] {
  return blocks.map((b) => (b.startsWith('## ') ? 'h' : b.startsWith('- ') ? 'l' : 'p'));
}

describe('insights articles', () => {
  it('have unique ids, and the slug equals the id (routes use the id)', () => {
    const ids = INSIGHTS.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const a of INSIGHTS) expect(a.slug).toBe(a.id);
  });

  it('carry a valid ISO date that is not in the future', () => {
    for (const a of INSIGHTS) {
      expect(a.date, a.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(a.date).getTime(), a.id).toBeLessThanOrEqual(Date.now());
    }
  });

  it('have the same section structure in Arabic and English', () => {
    for (const a of INSIGHTS) {
      const ar = shape(a.content.ar).filter((s) => s === 'h');
      const en = shape(a.content.en).filter((s) => s === 'h');
      expect(ar.length, a.id).toBe(en.length);
      expect(a.content.ar.length, a.id).toBeGreaterThanOrEqual(8);
    }
  });
});
