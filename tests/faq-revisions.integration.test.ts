import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Pool } from 'pg';
import { MIGRATIONS } from '@/lib/leads/migrations';
import { FAQ_REVISIONS_2026_11 } from '@/lib/content-store/faq-revisions-2026-11';

/**
 * Migration 4 against a real PostgreSQL: an FAQ answer still holding the old
 * seed text is rewritten; one the owner edited in the admin is left alone.
 * Skipped unless TEST_DATABASE_URL is set (CI provides one).
 */
const url = process.env.TEST_DATABASE_URL;
const schema = `it_faq_${Date.now()}`;

describe.skipIf(!url)('migration 4 — FAQ answer revisions (integration)', () => {
  let pool: Pool;

  beforeAll(async () => {
    const admin = new Pool({ connectionString: url });
    await admin.query(`CREATE SCHEMA ${schema}`);
    await admin.end();
    pool = new Pool({ connectionString: url, options: `-c search_path=${schema},public` });
    // Schema as it stood before migration 4.
    for (const migration of MIGRATIONS.filter((m) => m.id < 4)) await pool.query(migration.sql);
  });

  afterAll(async () => {
    await pool?.query(`DROP SCHEMA IF EXISTS ${schema} CASCADE`);
    await pool?.end();
  });

  it('rewrites unedited answers and leaves edited ones', async () => {
    const [untouched, edited] = FAQ_REVISIONS_2026_11;
    const ownerAnswer = { ar: 'إجابة كتبها المالك', en: 'An answer the owner wrote' };
    await pool.query(
      `INSERT INTO content_documents (collection, id, data) VALUES
         ('faq', $1, $2), ('faq', $3, $4)`,
      [
        untouched.id,
        JSON.stringify({ id: untouched.id, answer: untouched.from, status: 'published' }),
        edited.id,
        JSON.stringify({ id: edited.id, answer: ownerAnswer, status: 'published' }),
      ]
    );

    await pool.query(MIGRATIONS.find((m) => m.id === 4)!.sql);

    const { rows } = await pool.query<{ id: string; data: { answer: unknown; status: string } }>(
      `SELECT id, data FROM content_documents WHERE collection = 'faq'`
    );
    const byId = Object.fromEntries(rows.map((row) => [row.id, row.data]));
    expect(byId[untouched.id].answer).toEqual(untouched.to);
    expect(byId[untouched.id].status).toBe('published');
    expect(byId[edited.id].answer).toEqual(ownerAnswer);
  });
});
