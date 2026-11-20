import type { CommissionStatus } from './types';

/**
 * Money and commission rules for the partner ledger.
 *
 * Amounts are integer US cents and rates are integer basis points (1% = 100 bp)
 * all the way down, so a commission is computed with integer arithmetic and
 * never accumulates binary floating-point error. `0.1 * 3` is not `0.3` in a
 * float; it is in cents. Dollars only exist at the edges: parsing what an admin
 * typed and formatting what an admin reads.
 */

/** Largest sale the ledger accepts: USD 10,000,000.00 — far above any real deal, far below 2^53. */
export const MAX_SALE_CENTS = 1_000_000_000;

/**
 * "1,250.5" → 125050. Accepts up to two decimal places and an optional thousands
 * separator; rejects anything else (negative, three decimals, exponent notation,
 * text) by returning null rather than guessing.
 */
export function parseUsdToCents(input: string): number | null {
  const value = input.trim().replace(/,/g, '');
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(value);
  if (!match) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  if (!Number.isSafeInteger(cents) || cents <= 0 || cents > MAX_SALE_CENTS) return null;
  return cents;
}

/** "30" → 3000, "12.5" → 1250. Strictly between 0 and 100 %, at most two decimals. */
export function parseRateToBasisPoints(input: string): number | null {
  const match = /^(\d{1,3})(?:\.(\d{1,2}))?$/.exec(input.trim());
  if (!match) return null;
  const bp = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  if (bp <= 0 || bp > 10_000) return null;
  return bp;
}

/**
 * The commission on a sale, rounded half-up to the cent.
 * USD 1,000.00 at 25 % → 100000 × 2500 / 10000 = 25000 cents = USD 250.00.
 */
export function commissionCents(saleCents: number, rateBp: number): number {
  if (!Number.isSafeInteger(saleCents) || !Number.isSafeInteger(rateBp) || saleCents < 0 || rateBp < 0) {
    throw new RangeError('commissionCents expects non-negative integers');
  }
  return Math.floor((saleCents * rateBp + 5_000) / 10_000);
}

export const centsToUsd = (cents: number): number => cents / 100;
export const basisPointsToPercent = (bp: number): number => bp / 100;
export const usdToCents = (usd: number): number => Math.round(usd * 100);
export const percentToBasisPoints = (percent: number): number => Math.round(percent * 100);

/** "USD 1,250.50" in both locales: Latin digits, two decimals, no float drift. */
export function formatCents(cents: number): string {
  const whole = Math.trunc(cents / 100).toLocaleString('en-US');
  const fraction = String(Math.abs(cents % 100)).padStart(2, '0');
  return `USD ${whole}.${fraction}`;
}

/**
 * Commission lifecycle. A recorded commission starts in review; nothing is
 * payable until someone approves it, and nothing is ever deleted — a mistake is
 * reversed, which keeps the history auditable.
 *
 *   pending_review → approved | disputed | reversed
 *   approved       → paid     | disputed | reversed
 *   disputed       → approved | reversed
 *   paid           → reversed | disputed     (a refund, or a challenged payout)
 *   reversed       → (terminal)
 */
const TRANSITIONS: Record<CommissionStatus, readonly CommissionStatus[]> = {
  pending_review: ['approved', 'disputed', 'reversed'],
  approved: ['paid', 'disputed', 'reversed'],
  disputed: ['approved', 'reversed'],
  paid: ['reversed', 'disputed'],
  reversed: [],
};

export const COMMISSION_STATUSES = Object.keys(TRANSITIONS) as CommissionStatus[];

export function isCommissionStatus(value: unknown): value is CommissionStatus {
  return typeof value === 'string' && value in TRANSITIONS;
}

export function canTransitionCommission(from: CommissionStatus, to: CommissionStatus): boolean {
  return TRANSITIONS[from].includes(to);
}

export function nextCommissionStatuses(from: CommissionStatus): readonly CommissionStatus[] {
  return TRANSITIONS[from];
}
