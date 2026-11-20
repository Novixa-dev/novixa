import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Pool } from 'pg';
import { PostgresContentStore } from '@/lib/content-store/postgres-store';
import { buildContentSeed } from '@/lib/content-store/seed';

/**
 * The admin's content store against a real PostgreSQL: the part of the admin
 * that used to vanish on every restart.
 *
 * Skipped unless TEST_DATABASE_URL is set (CI provides a service container).
 * Works inside a throwaway schema of its own; never point it at production.
 */
const url = process.env.TEST_DATABASE_URL;
const schema = `it_content_${Date.now()}`;

describe.skipIf(!url)('PostgresContentStore (integration)', () => {
  let pool: Pool;
  let store: PostgresContentStore;
  const seed = buildContentSeed();

  beforeAll(async () => {
    const admin = new Pool({ connectionString: url });
    await admin.query(`CREATE SCHEMA ${schema}`);
    await admin.end();
    pool = new Pool({ connectionString: url, options: `-c search_path=${schema},public` });
    store = new PostgresContentStore(pool);
  });

  afterAll(async () => {
    await pool?.query(`DROP SCHEMA IF EXISTS ${schema} CASCADE`);
    await pool?.end();
  });

  it('seeds the site content on first use', async () => {
    expect(await store.listCatalog()).toHaveLength(seed.catalog.length);
    expect(await store.listFaqs()).toHaveLength(seed.faqs.length);
    expect(await store.listPartners()).toHaveLength(0);
    expect((await store.listCampaigns()).every((c) => c.status === 'draft')).toBe(true);
  });

  it('survives a restart: a new store instance sees the same edits, and the seed never overwrites or resurrects', async () => {
    const [first, second] = await store.listFaqs();
    await store.updateFaq(first.id, { answer: { ar: 'إجابة عدّلها المالك', en: 'Owner-edited answer' } });
    await store.deleteFaq(second.id);

    // A fresh process: re-runs migrations and the seed.
    const restarted = new PostgresContentStore(pool);
    expect((await restarted.getFaq(first.id))?.answer.ar).toBe('إجابة عدّلها المالك');
    expect(await restarted.getFaq(second.id)).toBeNull();
    expect(await restarted.listFaqs()).toHaveLength(seed.faqs.length - 1);
  });

  it('round-trips Arabic content and keeps updates stamped', async () => {
    const created = await store.createCatalog({
      kind: 'service',
      slug: 'it-arabic',
      title: { ar: 'نظام إدارة العيادات', en: 'Clinic system' },
      description: { ar: 'وصف عربي', en: 'English description' },
      tags: ['حجز'],
      features: ['ملفات المرضى'],
      publicRoute: '/services/it-arabic',
      status: 'draft',
    });
    const updated = await store.updateCatalog(created.id, { status: 'active' });
    expect(updated?.title.ar).toBe('نظام إدارة العيادات');
    expect(updated?.status).toBe('active');
    expect(updated!.updatedAt >= created.updatedAt).toBe(true);
    expect((await store.listCatalog('service', 'العيادات')).map((i) => i.id)).toContain(created.id);
  });

  it('never silently replaces a record when a slug collides', async () => {
    const input = {
      kind: 'product' as const,
      slug: 'it-collide',
      title: { ar: 'أ', en: 'A' },
      description: { ar: '', en: '' },
      tags: [],
      features: [],
      publicRoute: '/products/it-collide',
      status: 'draft' as const,
    };
    const a = await store.createCatalog(input);
    const b = await store.createCatalog({ ...input, title: { ar: 'ب', en: 'B' } });
    expect(b.id).not.toBe(a.id);
    expect((await store.getCatalog(a.id))?.title.en).toBe('A');
  });

  it('keeps the ledger in integer cents and enforces the lifecycle', async () => {
    const partner = await store.createPartner({
      name: 'شريك تجريبي',
      email: 'partner@example.com',
      referralCode: 'NVX-IT',
      defaultCommissionRate: 30,
      status: 'active',
    });
    const c = await store.recordCommission({
      partnerId: partner.id,
      partnerName: partner.name,
      saleAmountUsd: 1234.56,
      commissionRate: 30,
      commissionAmountUsd: 1, // ignored
      status: 'paid', // ignored: everything starts in review
    });
    expect(c.status).toBe('pending_review');
    expect(c.commissionAmountUsd).toBe(370.37);

    const { rows } = await pool.query('SELECT sale_cents, rate_bp, commission_cents FROM partner_commissions WHERE id = $1', [c.id]);
    expect(rows[0]).toEqual({ sale_cents: '123456', rate_bp: 3000, commission_cents: '37037' });

    expect(await store.updateCommissionStatus(c.id, 'paid')).toBeNull();
    await store.updateCommissionStatus(c.id, 'approved');
    const paid = await store.updateCommissionStatus(c.id, 'paid', 'bank transfer ref 42');
    expect(paid?.status).toBe('paid');
    expect(paid?.paidAt).toBeTruthy();
    expect(paid?.notes).toBe('bank transfer ref 42');

    // A partner with history cannot be deleted, at the store or at the database.
    expect(await store.deletePartner(partner.id)).toBe(false);
    await expect(pool.query(`DELETE FROM content_documents WHERE collection = 'partner' AND id = $1`, [partner.id])).rejects.toThrow();
  });

  it('serialises concurrent edits instead of losing one', async () => {
    const faq = (await store.listFaqs())[0];
    await Promise.all([
      store.updateFaq(faq.id, { order: 101 }),
      store.updateFaq(faq.id, { topic: 'general' }),
    ]);
    const after = await store.getFaq(faq.id);
    expect(after?.order).toBe(101);
    expect(after?.topic).toBe('general');
  });

  it('writes and reads the audit trail, newest first', async () => {
    await store.logAudit({ actor: 'owner@novixa.dev', action: 'faq.update', entity: 'faq', entityId: 'f1', summary: 'تعديل' });
    await store.logAudit({ actor: 'owner@novixa.dev', action: 'faq.delete', entity: 'faq', entityId: 'f1' });
    const trail = await store.listAudit(2);
    expect(trail.map((e) => e.action)).toEqual(['faq.delete', 'faq.update']);
    expect(trail[1].summary).toBe('تعديل');
  });
});
