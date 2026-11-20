import { getPool } from '@/lib/db';
import { MemoryContentStore } from './memory-store';
import { PostgresContentStore } from './postgres-store';
import type { ContentStore } from './types';

export * from './types';
export { MemoryContentStore } from './memory-store';
export { PostgresContentStore } from './postgres-store';

const globalForContentStore = globalThis as unknown as { __novixaContentStore?: ContentStore | null };

/**
 * The admin's content store (catalog, FAQs, articles, case studies, partners
 * and their commission ledger, campaigns).
 *
 *  - `DATABASE_URL` set → PostgreSQL: survives restarts and deploys, shared by
 *    every server process. Production.
 *  - otherwise → in-process memory, seeded from the site's source content.
 *    Edits last until the process restarts; the admin says so on every page.
 *
 * Cached on globalThis so `next dev` hot reloads keep one instance.
 */
export function getContentStore(): ContentStore {
  if (globalForContentStore.__novixaContentStore) {
    return globalForContentStore.__novixaContentStore;
  }
  const pool = getPool();
  const store: ContentStore = pool ? new PostgresContentStore(pool) : new MemoryContentStore();
  globalForContentStore.__novixaContentStore = store;
  return store;
}
