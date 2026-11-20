import { describe, expect, it } from 'vitest';
import { MemoryContentStore } from '@/lib/content-store/memory-store';
import { buildContentSeed } from '@/lib/content-store/seed';
import {
  canTransitionCommission,
  commissionCents,
  COMMISSION_STATUSES,
  formatCents,
  parseRateToBasisPoints,
  parseUsdToCents,
} from '@/lib/content-store/money';

describe('money', () => {
  it('parses typed dollar amounts into integer cents, and rejects anything ambiguous', () => {
    expect(parseUsdToCents('500')).toBe(50000);
    expect(parseUsdToCents('1,250.5')).toBe(125050);
    expect(parseUsdToCents(' 0.10 ')).toBe(10);
    for (const bad of ['', '0', '-5', '1.234', '1e3', 'abc', '10000000.01']) {
      expect(parseUsdToCents(bad), bad).toBeNull();
    }
  });

  it('parses rates into basis points, strictly above 0 and at most 100 %', () => {
    expect(parseRateToBasisPoints('30')).toBe(3000);
    expect(parseRateToBasisPoints('12.5')).toBe(1250);
    expect(parseRateToBasisPoints('100')).toBe(10000);
    for (const bad of ['0', '100.01', '-1', '30%', '']) {
      expect(parseRateToBasisPoints(bad), bad).toBeNull();
    }
  });

  it('computes commissions in integer cents with half-up rounding', () => {
    // The master prompt's illustration: a 25 % ceiling on USD 1,000.
    expect(commissionCents(100_000, 2_500)).toBe(25_000);
    // ...split 20 points to a sub-affiliate and 5 to the parent: 25 %, never 45 %.
    expect(commissionCents(100_000, 2_000) + commissionCents(100_000, 500)).toBe(commissionCents(100_000, 2_500));
    // Rounding: 33.33 % of USD 0.10 is 3.333 cents → 3; 1.5 cents rounds up to 2.
    expect(commissionCents(10, 3_333)).toBe(3);
    expect(commissionCents(5, 3_000)).toBe(2);
    // The float trap: 0.1 + 0.2 !== 0.3, but 10 + 20 === 30.
    expect(commissionCents(10, 10_000) + commissionCents(20, 10_000)).toBe(30);
    expect(() => commissionCents(1.5, 100)).toThrow(RangeError);
  });

  it('formats cents without float drift', () => {
    expect(formatCents(125_050)).toBe('USD 1,250.50');
    expect(formatCents(5)).toBe('USD 0.05');
  });
});

describe('commission lifecycle', () => {
  it('cannot pay what was never approved, and nothing leaves "reversed"', () => {
    expect(canTransitionCommission('pending_review', 'paid')).toBe(false);
    expect(canTransitionCommission('pending_review', 'approved')).toBe(true);
    expect(canTransitionCommission('approved', 'paid')).toBe(true);
    expect(canTransitionCommission('paid', 'reversed')).toBe(true);
    for (const to of COMMISSION_STATUSES) {
      expect(canTransitionCommission('reversed', to)).toBe(false);
    }
  });
});

describe('content seed', () => {
  const seed = buildContentSeed('2026-01-01T00:00:00.000Z');

  it('seeds the site content with unique ids per collection', () => {
    for (const [name, items] of Object.entries(seed)) {
      const ids = items.map((item: { id: string }) => item.id);
      expect(new Set(ids).size, name).toBe(ids.length);
    }
    expect(seed.catalog.length).toBeGreaterThan(0);
    expect(seed.faqs.length).toBeGreaterThan(0);
  });

  it('seeds no partner and no live campaign — those must be real before they exist', () => {
    expect(seed).not.toHaveProperty('partners');
    expect(seed.campaigns.every((campaign) => campaign.status === 'draft')).toBe(true);
  });
});

describe('MemoryContentStore ledger rules', () => {
  const newPartner = (store: MemoryContentStore) =>
    store.createPartner({
      name: 'Test Partner',
      email: 'p@example.com',
      referralCode: 'NVX-T',
      defaultCommissionRate: 30,
      status: 'active',
    });

  it('records a commission in review and recomputes the amount itself', async () => {
    const store = new MemoryContentStore();
    const partner = await newPartner(store);
    const recorded = await store.recordCommission({
      partnerId: partner.id,
      partnerName: partner.name,
      saleAmountUsd: 1234.56,
      commissionRate: 30,
      commissionAmountUsd: 999_999, // a wrong caller-supplied amount is ignored
      status: 'paid', // so is an attempt to skip review
    });
    expect(recorded.status).toBe('pending_review');
    expect(recorded.commissionAmountUsd).toBe(370.37); // 123456 × 3000 / 10000 = 37036.8 → 37037 cents
  });

  it('enforces the lifecycle and stamps the payout date', async () => {
    const store = new MemoryContentStore();
    const partner = await newPartner(store);
    const c = await store.recordCommission({
      partnerId: partner.id,
      partnerName: partner.name,
      saleAmountUsd: 500,
      commissionRate: 30,
      commissionAmountUsd: 0,
      status: 'pending_review',
    });
    expect(await store.updateCommissionStatus(c.id, 'paid')).toBeNull();
    expect((await store.updateCommissionStatus(c.id, 'approved'))?.status).toBe('approved');
    const paid = await store.updateCommissionStatus(c.id, 'paid');
    expect(paid?.status).toBe('paid');
    expect(paid?.paidAt).toBeTruthy();
  });

  it('refuses to delete a partner with commission history', async () => {
    const store = new MemoryContentStore();
    const partner = await newPartner(store);
    const spare = await store.createPartner({ ...partner, referralCode: 'NVX-S' });
    await store.recordCommission({
      partnerId: partner.id,
      partnerName: partner.name,
      saleAmountUsd: 100,
      commissionRate: 30,
      commissionAmountUsd: 0,
      status: 'pending_review',
    });
    expect(await store.deletePartner(partner.id)).toBe(false);
    expect(await store.getPartner(partner.id)).not.toBeNull();
    expect(await store.deletePartner(spare.id)).toBe(true);
  });

  it('keeps an audit trail, newest first', async () => {
    const store = new MemoryContentStore();
    await store.logAudit({ actor: 'a@x', action: 'faq.create', entity: 'faq', entityId: 'f1' });
    await store.logAudit({ actor: 'a@x', action: 'faq.delete', entity: 'faq', entityId: 'f1' });
    expect((await store.listAudit()).map((e) => e.action)).toEqual(['faq.delete', 'faq.create']);
  });
});
