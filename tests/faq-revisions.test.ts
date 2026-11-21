import { describe, it, expect } from 'vitest';
import { FAQ_ITEMS } from '../src/content/faq';
import {
  FAQ_REVISIONS_2026_11,
  faqRevisionSql,
} from '../src/lib/content-store/faq-revisions-2026-11';

describe('FAQ answer revisions (migration 4)', () => {
  it('rewrites each answer to exactly what the source FAQ now says', () => {
    for (const revision of FAQ_REVISIONS_2026_11) {
      const source = FAQ_ITEMS.find((item) => item.id === revision.id);
      expect(source, revision.id).toBeDefined();
      expect(source?.answer).toEqual(revision.to);
      expect(revision.from).not.toEqual(revision.to);
    }
  });

  it('only touches an answer that still equals the old seed text', () => {
    const sql = faqRevisionSql();
    expect(sql.match(/UPDATE content_documents/g)).toHaveLength(FAQ_REVISIONS_2026_11.length);
    expect(sql.match(/AND data->'answer' = '/g)).toHaveLength(FAQ_REVISIONS_2026_11.length);
  });

  it('keeps every FAQ id unique', () => {
    const ids = FAQ_ITEMS.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
