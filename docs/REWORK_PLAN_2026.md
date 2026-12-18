# Novixa Deep Rework & Professionalization Plan (2026)

## 1. Audit Summary (Repo, Live Site, & Ecosystem)
- **Repository:** `Novixa-dev/novixa` (Next.js 15 App Router, TypeScript, Tailwind CSS v4, `motion/react`, `lucide-react`).
- **Live Site:** `https://novixa.dev` (HTTP 200, Arabic `/ar` & English `/en` both live, zero console errors, zero broken images).
- **Other Novixa-dev Repositories:**
  - `huruf-platform`: Huruf (حروف) — The Yemeni Digital Library platform (semantic Arabic search, AI research tools, multi-format book ingestion).
  - `novixa-work-os`: Novixa WorkOS — Unified operating system for work execution, project delivery, and client relationships.
  - `novixa-aqar`, `hadramout-center-platform`, `easy-visa`, `Kitchen-POS`, `rinto`, `bffos`, `pizza-demo`.

## 2. Identified Issues & Improvements

### Phase 1: UI/UX, Copy, & Design-System Accuracy
1. **Fix `BackToTop` Overlap:** The fixed bottom-corner `BackToTop` button overlaps footer text (`المكلا، حضرموت`) and infrastructure card labels (`Novixa Ops`). Adjust positioning/visibility or safe spacing.
2. **Fix `/en/contact` Page Title Typo:** Change `"Request an Consultation"` -> `"Request a Consultation"`.
3. **Fix Footer Copyright Spacing:** Remove the extra space before the period in `© 2026 Novixa . All rights reserved.` / `© 2026 Novixa . جميع الحقوق محفوظة.`.
4. **Align `design-system` Content with Reality:** Update `src/content/design-system.ts` so it accurately reflects the live dual-surface architecture (deep slate dark header/hero/footer + crisp light-slate content canvas) instead of claiming the site is strictly dark-only.

### Phase 2: Portfolio & Product Ecosystem Sync
1. **Showcase `Huruf (حروف)` & `Novixa WorkOS`:** Add `Huruf (حروف)` (Yemeni Digital Library platform) to the live engineering work showcase in `src/content/data.ts` with accurate, non-fabricated technical details from `Novixa-dev/huruf-platform`.

### Phase 3: Verification, Push, & Live Deployment
1. Run `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run build`.
2. Commit changes cleanly with conventional commits.
3. Push to `origin/main` and monitor GitHub Actions (`ci.yml` & `deploy.yml`).
4. Re-verify `https://novixa.dev` via browser after deployment.
