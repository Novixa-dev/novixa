import { randomUUID } from 'node:crypto';
import type { Pool, PoolClient } from 'pg';
import { runMigrations } from '@/lib/leads/migrations';
import { canTransitionCommission, centsToUsd, commissionCents, percentToBasisPoints, usdToCents, basisPointsToPercent } from './money';
import { buildContentSeed } from './seed';
import type {
  ApplicationStatus,
  AuditEntry,
  AuditInput,
  CampaignApplicationInput,
  CampaignApplicationItem,
  CampaignInput,
  CampaignItem,
  CampaignStatus,
  CaseStudyInput,
  CaseStudyItem,
  CatalogInput,
  CatalogItem,
  CatalogKind,
  CommissionInput,
  CommissionItem,
  CommissionStatus,
  ContentStore,
  FaqInput,
  FaqItem,
  FaqTopic,
  InsightInput,
  InsightItem,
  PartnerInput,
  PartnerItem,
} from './types';

/**
 * The admin's content, persisted in PostgreSQL.
 *
 * Same behaviour as MemoryContentStore — same ids, sort orders, search and
 * seed — so the admin cannot tell them apart, except that this one survives a
 * restart and is shared by every server process. Documents live in
 * `content_documents` as JSON; the commission ledger has its own table with
 * integer cents (migration 3).
 */

type Collection = 'catalog' | 'faq' | 'insight' | 'case_study' | 'campaign' | 'application' | 'partner';

interface Timestamped {
  id: string;
  createdAt?: string;
  updatedAt?: string;
}

interface CommissionRow {
  id: string;
  partner_id: string;
  partner_name: string;
  lead_id: string | null;
  sale_cents: string;
  rate_bp: number;
  commission_cents: string;
  status: CommissionStatus;
  notes: string | null;
  recorded_at: Date;
  paid_at: Date | null;
}

const includes = (haystack: string | undefined, needle: string) => (haystack ?? '').toLowerCase().includes(needle);

function toCommission(row: CommissionRow): CommissionItem {
  return {
    id: row.id,
    partnerId: row.partner_id,
    partnerName: row.partner_name,
    leadId: row.lead_id ?? undefined,
    saleAmountUsd: centsToUsd(Number(row.sale_cents)),
    commissionRate: basisPointsToPercent(row.rate_bp),
    commissionAmountUsd: centsToUsd(Number(row.commission_cents)),
    status: row.status,
    notes: row.notes ?? undefined,
    recordedAt: row.recorded_at.toISOString(),
    paidAt: row.paid_at ? row.paid_at.toISOString() : undefined,
  };
}

export class PostgresContentStore implements ContentStore {
  readonly kind = 'postgres' as const;
  private schemaReady: Promise<unknown> | null = null;

  constructor(private readonly pool: Pool) {}

  /** Migrations and the idempotent seed, once per process; retried after a failure. */
  private ready(): Promise<unknown> {
    if (!this.schemaReady) {
      this.schemaReady = runMigrations(this.pool)
        .then(() => this.applySeed())
        .catch((error) => {
          this.schemaReady = null;
          throw error;
        });
    }
    return this.schemaReady;
  }

  private async applySeed(): Promise<void> {
    const seed = buildContentSeed();
    const entries: Array<[Collection, Timestamped]> = [
      ...seed.catalog.map((item) => ['catalog', item] as [Collection, Timestamped]),
      ...seed.faqs.map((item) => ['faq', item] as [Collection, Timestamped]),
      ...seed.insights.map((item) => ['insight', item] as [Collection, Timestamped]),
      ...seed.caseStudies.map((item) => ['case_study', item] as [Collection, Timestamped]),
      ...seed.campaigns.map((item) => ['campaign', item] as [Collection, Timestamped]),
    ];
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      for (const [collection, item] of entries) {
        // Register the seed id; only a first-ever registration inserts the document.
        const { rowCount } = await client.query(
          'INSERT INTO content_seeds (collection, id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
          [collection, item.id]
        );
        if (rowCount === 1) {
          await client.query(
            'INSERT INTO content_documents (collection, id, data) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
            [collection, item.id, JSON.stringify(item)]
          );
        }
      }
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK').catch(() => {});
      throw error;
    } finally {
      client.release();
    }
  }

  /* ---------------- generic document operations ---------------- */

  private async all<T>(collection: Collection): Promise<T[]> {
    await this.ready();
    const { rows } = await this.pool.query<{ data: T }>(
      'SELECT data FROM content_documents WHERE collection = $1',
      [collection]
    );
    return rows.map((row) => row.data);
  }

  private async one<T>(collection: Collection, id: string): Promise<T | null> {
    await this.ready();
    const { rows } = await this.pool.query<{ data: T }>(
      'SELECT data FROM content_documents WHERE collection = $1 AND id = $2',
      [collection, id]
    );
    return rows[0]?.data ?? null;
  }

  private async insert<T extends Timestamped>(collection: Collection, item: T): Promise<T> {
    await this.ready();
    // A slug-derived id that already exists gets a short suffix rather than
    // silently replacing the existing record.
    let candidate = item;
    for (let attempt = 0; attempt < 5; attempt++) {
      const { rowCount } = await this.pool.query(
        'INSERT INTO content_documents (collection, id, data) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
        [collection, candidate.id, JSON.stringify(candidate)]
      );
      if (rowCount === 1) return candidate;
      candidate = { ...item, id: `${item.id}-${randomUUID().slice(0, 4)}` };
    }
    throw new Error(`could not allocate an id for ${collection}/${item.id}`);
  }

  private async patch<T extends Timestamped>(
    collection: Collection,
    id: string,
    change: (existing: T) => T,
    client: Pool | PoolClient = this.pool
  ): Promise<T | null> {
    await this.ready();
    const { rows } = await client.query<{ data: T }>(
      'SELECT data FROM content_documents WHERE collection = $1 AND id = $2 FOR UPDATE',
      [collection, id]
    );
    if (!rows[0]) return null;
    const updated = change(rows[0].data);
    await client.query(
      'UPDATE content_documents SET data = $3, updated_at = now() WHERE collection = $1 AND id = $2',
      [collection, id, JSON.stringify(updated)]
    );
    return updated;
  }

  /** Read-modify-write inside one transaction, so two admins saving at once cannot interleave. */
  private async update<T extends Timestamped>(collection: Collection, id: string, change: (existing: T) => T): Promise<T | null> {
    await this.ready();
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const result = await this.patch<T>(collection, id, change, client);
      await client.query('COMMIT');
      return result;
    } catch (error) {
      await client.query('ROLLBACK').catch(() => {});
      throw error;
    } finally {
      client.release();
    }
  }

  private async remove(collection: Collection, id: string): Promise<boolean> {
    await this.ready();
    const { rowCount } = await this.pool.query('DELETE FROM content_documents WHERE collection = $1 AND id = $2', [
      collection,
      id,
    ]);
    return (rowCount ?? 0) > 0;
  }

  private stamp<T extends object>(patch: Partial<T>) {
    return (existing: T & Timestamped): T & Timestamped => ({
      ...existing,
      ...patch,
      id: existing.id,
      updatedAt: new Date().toISOString(),
    });
  }

  /* ---------------- catalog ---------------- */

  async listCatalog(kind?: CatalogKind | 'all', search?: string): Promise<CatalogItem[]> {
    let items = await this.all<CatalogItem>('catalog');
    if (kind && kind !== 'all') items = items.filter((i) => i.kind === kind);
    const q = search?.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (i) => includes(i.title.ar, q) || includes(i.title.en, q) || includes(i.slug, q) || includes(i.description.ar, q)
      );
    }
    return items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  getCatalog(id: string) {
    return this.one<CatalogItem>('catalog', id);
  }

  createCatalog(input: CatalogInput) {
    const now = new Date().toISOString();
    return this.insert<CatalogItem>('catalog', {
      ...input,
      id: `${input.kind}-${input.slug || randomUUID().slice(0, 8)}`,
      createdAt: now,
      updatedAt: now,
    });
  }

  updateCatalog(id: string, patch: Partial<CatalogInput>) {
    return this.update<CatalogItem>('catalog', id, this.stamp<CatalogItem>(patch));
  }

  deleteCatalog(id: string) {
    return this.remove('catalog', id);
  }

  /* ---------------- FAQ ---------------- */

  async listFaqs(topic?: FaqTopic | 'all', search?: string): Promise<FaqItem[]> {
    let items = await this.all<FaqItem>('faq');
    if (topic && topic !== 'all') items = items.filter((f) => f.topic === topic);
    const q = search?.trim().toLowerCase();
    if (q) {
      items = items.filter((f) => includes(f.question.ar, q) || includes(f.question.en, q) || includes(f.answer.ar, q));
    }
    return items.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  }

  getFaq(id: string) {
    return this.one<FaqItem>('faq', id);
  }

  createFaq(input: FaqInput) {
    const now = new Date().toISOString();
    return this.insert<FaqItem>('faq', { ...input, id: `faq-${randomUUID().slice(0, 8)}`, createdAt: now, updatedAt: now });
  }

  updateFaq(id: string, patch: Partial<FaqInput>) {
    return this.update<FaqItem>('faq', id, this.stamp<FaqItem>(patch));
  }

  deleteFaq(id: string) {
    return this.remove('faq', id);
  }

  /* ---------------- insights ---------------- */

  async listInsights(search?: string): Promise<InsightItem[]> {
    let items = await this.all<InsightItem>('insight');
    const q = search?.trim().toLowerCase();
    if (q) items = items.filter((i) => includes(i.title.ar, q) || includes(i.title.en, q) || includes(i.excerpt.ar, q));
    return items.sort((a, b) => b.date.localeCompare(a.date));
  }

  getInsight(id: string) {
    return this.one<InsightItem>('insight', id);
  }

  createInsight(input: InsightInput) {
    const now = new Date().toISOString();
    return this.insert<InsightItem>('insight', {
      ...input,
      id: `insight-${input.slug || randomUUID().slice(0, 8)}`,
      createdAt: now,
      updatedAt: now,
    });
  }

  updateInsight(id: string, patch: Partial<InsightInput>) {
    return this.update<InsightItem>('insight', id, this.stamp<InsightItem>(patch));
  }

  deleteInsight(id: string) {
    return this.remove('insight', id);
  }

  /* ---------------- case studies ---------------- */

  async listCaseStudies(search?: string): Promise<CaseStudyItem[]> {
    let items = await this.all<CaseStudyItem>('case_study');
    const q = search?.trim().toLowerCase();
    if (q) items = items.filter((c) => includes(c.title.ar, q) || includes(c.title.en, q) || includes(c.client, q));
    return items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  getCaseStudy(id: string) {
    return this.one<CaseStudyItem>('case_study', id);
  }

  createCaseStudy(input: CaseStudyInput) {
    const now = new Date().toISOString();
    return this.insert<CaseStudyItem>('case_study', {
      ...input,
      id: `case-study-${input.slug || randomUUID().slice(0, 8)}`,
      createdAt: now,
      updatedAt: now,
    });
  }

  updateCaseStudy(id: string, patch: Partial<CaseStudyInput>) {
    return this.update<CaseStudyItem>('case_study', id, this.stamp<CaseStudyItem>(patch));
  }

  deleteCaseStudy(id: string) {
    return this.remove('case_study', id);
  }

  /* ---------------- partners & commission ledger ---------------- */

  async listPartners(search?: string): Promise<PartnerItem[]> {
    let items = await this.all<PartnerItem>('partner');
    const q = search?.trim().toLowerCase();
    if (q) items = items.filter((p) => includes(p.name, q) || includes(p.email, q) || includes(p.referralCode, q));
    return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  getPartner(id: string) {
    return this.one<PartnerItem>('partner', id);
  }

  createPartner(input: PartnerInput) {
    const now = new Date().toISOString();
    return this.insert<PartnerItem>('partner', {
      ...input,
      id: `partner-${randomUUID().slice(0, 8)}`,
      createdAt: now,
      updatedAt: now,
    });
  }

  async updatePartner(id: string, patch: Partial<PartnerInput>): Promise<PartnerItem | null> {
    const updated = await this.update<PartnerItem>('partner', id, this.stamp<PartnerItem>(patch));
    // Ledger rows keep the name the partner had when each sale was recorded,
    // except that a rename is reflected so the list stays readable.
    if (updated && patch.name) {
      await this.pool.query('UPDATE partner_commissions SET partner_name = $2 WHERE partner_id = $1', [id, updated.name]);
    }
    return updated;
  }

  async deletePartner(id: string): Promise<boolean> {
    await this.ready();
    const { rows } = await this.pool.query<{ n: string }>(
      'SELECT count(*)::text AS n FROM partner_commissions WHERE partner_id = $1',
      [id]
    );
    if (Number(rows[0]?.n ?? 0) > 0) return false;
    return this.remove('partner', id);
  }

  async listCommissions(partnerId?: string): Promise<CommissionItem[]> {
    await this.ready();
    const { rows } = partnerId
      ? await this.pool.query<CommissionRow>(
          'SELECT * FROM partner_commissions WHERE partner_id = $1 ORDER BY recorded_at DESC, id',
          [partnerId]
        )
      : await this.pool.query<CommissionRow>('SELECT * FROM partner_commissions ORDER BY recorded_at DESC, id');
    return rows.map(toCommission);
  }

  async recordCommission(input: CommissionInput): Promise<CommissionItem> {
    await this.ready();
    const saleCents = usdToCents(input.saleAmountUsd);
    const rateBp = percentToBasisPoints(input.commissionRate);
    const { rows } = await this.pool.query<CommissionRow>(
      `INSERT INTO partner_commissions
         (id, partner_id, partner_name, lead_id, sale_cents, rate_bp, commission_cents, status, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending_review', $8)
       RETURNING *`,
      [
        `comm-${randomUUID().slice(0, 8)}`,
        input.partnerId,
        input.partnerName,
        input.leadId ?? null,
        saleCents,
        rateBp,
        commissionCents(saleCents, rateBp),
        input.notes ?? null,
      ]
    );
    return toCommission(rows[0]);
  }

  async updateCommissionStatus(id: string, status: CommissionStatus, notes?: string): Promise<CommissionItem | null> {
    await this.ready();
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const { rows } = await client.query<CommissionRow>('SELECT * FROM partner_commissions WHERE id = $1 FOR UPDATE', [id]);
      const existing = rows[0];
      if (!existing || !canTransitionCommission(existing.status, status)) {
        await client.query('ROLLBACK');
        return null;
      }
      const { rows: updated } = await client.query<CommissionRow>(
        `UPDATE partner_commissions
            SET status = $2,
                notes = COALESCE($3, notes),
                paid_at = CASE WHEN $2 = 'paid' THEN now() ELSE paid_at END
          WHERE id = $1
          RETURNING *`,
        [id, status, notes ?? null]
      );
      await client.query('COMMIT');
      return toCommission(updated[0]);
    } catch (error) {
      await client.query('ROLLBACK').catch(() => {});
      throw error;
    } finally {
      client.release();
    }
  }

  /* ---------------- campaigns & applications ---------------- */

  async listCampaigns(status?: CampaignStatus | 'all'): Promise<CampaignItem[]> {
    let items = await this.all<CampaignItem>('campaign');
    if (status && status !== 'all') items = items.filter((c) => c.status === status);
    return items.sort((a, b) => b.startDate.localeCompare(a.startDate));
  }

  getCampaign(id: string) {
    return this.one<CampaignItem>('campaign', id);
  }

  createCampaign(input: CampaignInput) {
    const now = new Date().toISOString();
    return this.insert<CampaignItem>('campaign', {
      ...input,
      id: `campaign-${input.slug || randomUUID().slice(0, 8)}`,
      createdAt: now,
      updatedAt: now,
    });
  }

  updateCampaign(id: string, patch: Partial<CampaignInput>) {
    return this.update<CampaignItem>('campaign', id, this.stamp<CampaignItem>(patch));
  }

  deleteCampaign(id: string) {
    return this.remove('campaign', id);
  }

  async listApplications(campaignId?: string): Promise<CampaignApplicationItem[]> {
    let items = await this.all<CampaignApplicationItem>('application');
    if (campaignId) items = items.filter((a) => a.campaignId === campaignId);
    return items.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  }

  createApplication(input: CampaignApplicationInput) {
    return this.insert<CampaignApplicationItem>('application', {
      ...input,
      id: `app-${randomUUID().slice(0, 8)}`,
      submittedAt: new Date().toISOString(),
    });
  }

  updateApplicationStatus(id: string, status: ApplicationStatus, internalNotes?: string) {
    return this.update<CampaignApplicationItem>('application', id, (existing) => ({
      ...existing,
      status,
      internalNotes: internalNotes !== undefined ? internalNotes : existing.internalNotes,
      reviewedAt: new Date().toISOString(),
    }));
  }

  /* ---------------- audit ---------------- */

  async logAudit(input: AuditInput): Promise<void> {
    await this.ready();
    await this.pool.query(
      'INSERT INTO admin_audit_log (actor, action, entity, entity_id, summary) VALUES ($1, $2, $3, $4, $5)',
      [input.actor, input.action, input.entity, input.entityId, input.summary?.slice(0, 500) ?? null]
    );
  }

  async listAudit(limit = 50): Promise<AuditEntry[]> {
    await this.ready();
    const { rows } = await this.pool.query<{
      id: string;
      at: Date;
      actor: string;
      action: string;
      entity: string;
      entity_id: string;
      summary: string | null;
    }>('SELECT * FROM admin_audit_log ORDER BY at DESC, id DESC LIMIT $1', [Math.min(Math.max(limit, 1), 500)]);
    return rows.map((row) => ({
      id: String(row.id),
      at: row.at.toISOString(),
      actor: row.actor,
      action: row.action,
      entity: row.entity,
      entityId: row.entity_id,
      summary: row.summary ?? undefined,
    }));
  }
}
