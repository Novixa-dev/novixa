import type { Pool } from 'pg';
import { faqRevisionSql } from '@/lib/content-store/faq-revisions-2026-11';

/**
 * Schema migrations, applied in order, each exactly once.
 *
 * Append only. A migration that has run in production is never edited — write
 * a new one. Applied under a Postgres advisory lock, so two app instances
 * starting together cannot race each other through the same migration.
 */
export const MIGRATIONS: Array<{ id: number; name: string; sql: string }> = [
  {
    id: 1,
    name: 'create_leads',
    sql: `
      CREATE EXTENSION IF NOT EXISTS pgcrypto;

      CREATE TABLE leads (
        id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        receipt_id       text NOT NULL UNIQUE,
        source           text NOT NULL CHECK (source IN ('contact', 'start-project')),
        locale           text NOT NULL CHECK (locale IN ('ar', 'en')),
        name             text NOT NULL,
        email            text NOT NULL,
        company          text,
        phone            text,
        project_type     text,
        service_needed   text,
        industry         text,
        problem          text,
        existing_system  text,
        budget_range     text,
        timeline         text,
        details          text,
        status           text NOT NULL DEFAULT 'new'
                         CHECK (status IN ('new','contacted','qualified','proposal','won','lost','spam')),
        notes            text NOT NULL DEFAULT '',
        email_delivered  boolean NOT NULL DEFAULT false,
        created_at       timestamptz NOT NULL DEFAULT now(),
        updated_at       timestamptz NOT NULL DEFAULT now()
      );

      CREATE INDEX leads_created_at_idx ON leads (created_at DESC);
      CREATE INDEX leads_status_idx ON leads (status);
    `,
  },
  {
    id: 2,
    name: 'enhance_leads_ops',
    sql: `
      ALTER TABLE leads
        ADD COLUMN IF NOT EXISTS priority text NOT NULL DEFAULT 'medium'
          CHECK (priority IN ('urgent', 'high', 'medium', 'low')),
        ADD COLUMN IF NOT EXISTS follow_up_date date,
        ADD COLUMN IF NOT EXISTS assignee text,
        ADD COLUMN IF NOT EXISTS tags text[] NOT NULL DEFAULT '{}',
        ADD COLUMN IF NOT EXISTS utm_source text,
        ADD COLUMN IF NOT EXISTS utm_medium text,
        ADD COLUMN IF NOT EXISTS utm_campaign text,
        ADD COLUMN IF NOT EXISTS referrer text;

      CREATE INDEX IF NOT EXISTS leads_priority_idx ON leads (priority);
      CREATE INDEX IF NOT EXISTS leads_follow_up_date_idx ON leads (follow_up_date);

      CREATE TABLE IF NOT EXISTS lead_activities (
        id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        lead_id    uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
        author     text NOT NULL,
        action     text NOT NULL,
        details    text,
        created_at timestamptz NOT NULL DEFAULT now()
      );

      CREATE INDEX IF NOT EXISTS lead_activities_lead_id_idx ON lead_activities (lead_id, created_at DESC);
    `,
  },
  {
    // The admin's content (catalog, FAQs, articles, case studies, campaigns,
    // applications, partners) as one JSON document per record: the shapes are
    // still moving and none of them needs relational queries. The partner
    // ledger is the exception — money gets real columns, integer cents and
    // basis points, and a foreign key that stops a partner with history being
    // deleted. src/lib/content-store/postgres-store.ts
    id: 3,
    name: 'create_content_store',
    sql: `
      CREATE TABLE content_documents (
        collection text NOT NULL CHECK (collection IN
          ('catalog', 'faq', 'insight', 'case_study', 'campaign', 'application', 'partner')),
        id         text NOT NULL,
        data       jsonb NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        PRIMARY KEY (collection, id)
      );

      -- Every seed id ever applied. A seed is inserted only the first time its
      -- id appears here, so an edited seed is never overwritten and a deleted
      -- one never comes back.
      CREATE TABLE content_seeds (
        collection text NOT NULL,
        id         text NOT NULL,
        seeded_at  timestamptz NOT NULL DEFAULT now(),
        PRIMARY KEY (collection, id)
      );

      CREATE TABLE partner_commissions (
        id                 text PRIMARY KEY,
        partner_id         text NOT NULL,
        partner_collection text NOT NULL DEFAULT 'partner' CHECK (partner_collection = 'partner'),
        partner_name       text NOT NULL,
        lead_id            text,
        sale_cents         bigint  NOT NULL CHECK (sale_cents > 0),
        rate_bp            integer NOT NULL CHECK (rate_bp > 0 AND rate_bp <= 10000),
        commission_cents   bigint  NOT NULL CHECK (commission_cents >= 0),
        status             text NOT NULL DEFAULT 'pending_review'
          CHECK (status IN ('pending_review', 'approved', 'paid', 'disputed', 'reversed')),
        notes              text,
        recorded_at        timestamptz NOT NULL DEFAULT now(),
        paid_at            timestamptz,
        FOREIGN KEY (partner_collection, partner_id)
          REFERENCES content_documents (collection, id) ON DELETE RESTRICT
      );
      CREATE INDEX partner_commissions_partner_idx ON partner_commissions (partner_id, recorded_at DESC);

      CREATE TABLE admin_audit_log (
        id        bigserial PRIMARY KEY,
        at        timestamptz NOT NULL DEFAULT now(),
        actor     text NOT NULL,
        action    text NOT NULL,
        entity    text NOT NULL,
        entity_id text NOT NULL,
        summary   text
      );
      CREATE INDEX admin_audit_log_at_idx ON admin_audit_log (at DESC);
    `,
  },
  {
    // Corrects four seeded FAQ answers that overstated delivery time, pricing
    // and code ownership — only where the stored answer is still the original
    // seed text, so an answer edited in the admin is never overwritten.
    // src/lib/content-store/faq-revisions-2026-11.ts
    id: 4,
    name: 'revise_faq_answers_2026_11',
    sql: faqRevisionSql(),
  },
];

const LOCK_KEY = 7_041_771; // arbitrary, stable: "novixa migrations"

export async function runMigrations(pool: Pool): Promise<number[]> {
  const client = await pool.connect();
  const applied: number[] = [];
  try {
    await client.query('SELECT pg_advisory_lock($1)', [LOCK_KEY]);
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id         integer PRIMARY KEY,
        name       text NOT NULL,
        applied_at timestamptz NOT NULL DEFAULT now()
      )
    `);
    const { rows } = await client.query<{ id: number }>('SELECT id FROM schema_migrations');
    const done = new Set(rows.map((row) => row.id));

    for (const migration of MIGRATIONS) {
      if (done.has(migration.id)) continue;
      await client.query('BEGIN');
      try {
        await client.query(migration.sql);
        await client.query('INSERT INTO schema_migrations (id, name) VALUES ($1, $2)', [
          migration.id,
          migration.name,
        ]);
        await client.query('COMMIT');
        applied.push(migration.id);
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      }
    }
  } finally {
    await client.query('SELECT pg_advisory_unlock($1)', [LOCK_KEY]).catch(() => {});
    client.release();
  }
  return applied;
}
