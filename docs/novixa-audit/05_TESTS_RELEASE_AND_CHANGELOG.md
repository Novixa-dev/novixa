# 05 — Tests, release and changelog

## Tests actually run (2026-11-21, Windows, Node 22, local worktree)

| Command | Result |
|---|---|
| `npx tsc --noEmit` | clean |
| `npm run lint` | clean |
| `npx vitest run` | **193 passed**, 15 skipped (PostgreSQL integration tests skip locally without Docker; they run in CI) |
| `npm run build` (with `NEXT_PUBLIC_SITE_URL=https://novixa.dev`) | success; shared first-load JS 102 kB |
| `next start` + HTTP smoke checks on `/ar/products/pulse`, `/ar/products/booking`, `/en/products/aqar`, `/ar`, `/ar/work`, `/ar/industries`, `/en/industries` | No `LIVE` badge, no `200 OK`, no real-estate CTA outside Aqar, "8" roles on Aqar, industries show "what we measure", case figures labelled simulated, no `60%` |
| Built-in browser on `/ar/products/pulse` and `/ar/products/aqar` | Status badges and CTA render in RTL; footer links resolve to `/services/{slug}`, `/solutions/{slug}`, `/products/{slug}` with registry badges |

**Not run locally:** Playwright E2E (runs in CI on three viewports), Lighthouse (to be run against production after deploy — see below).

## New tests (in `tests/claims-integrity.test.ts`)

- Forbidden patterns: cost-saving percentage; invented outcome percentage (`بنسبة N%`, `N% faster/reduction/drop/boost/higher/no-show`); "achieved domain metrics"; case figures labelled "measured"; `200 OK`; `24/7` / «على مدار الساعة».
- Registry: Pulse is `CONCEPT`; Concept/Guided-demo products have no `http` demo URL; Aqar heading number equals `roles.length` (8); every product has a unique closing CTA and no real-estate wording outside Aqar.

## Release

Deploys only through the existing pipeline: push to `main` → `CI` → `Deploy` (`workflow_run`, gated on CI success, health check on `/api/health` reporting the commit SHA, and a canonical check on `/ar`). Rollback: `deploy.sh` keeps the previous image and rolls back automatically on a failed health gate; manual rollback is documented in `deploy/README.md`.

Post-deploy verification is recorded in the changelog row below.

## Changelog

| Date | Commit | Scope | Verification |
|---|---|---|---|
| 2026-11-21 | (this commit) | `fix(content)`: product registry with canonical statuses; Aqar 8 roles; per-product CTAs; removal of fake server status, invented percentages, false hosting region/24-7 claims; honest Restaurant/Booking/Pulse/Muhajim copy; solutions demo availability; industries "what we measure"; case figures labelled simulated; footer from data; claims tests; `docs/novixa-audit/` | Local: typecheck, lint, 193 unit tests, build, HTTP + browser smoke. Live: see next row once deployed. |

## Progress log

- **Phase 00 (discovery):** done — baseline, repo map, deploy path, live health = `295f480`.
- **Phase 01 (research & inventory):** done for all 11 hosts and the Aqar repo; competitor scan of 6 regional companies.
- **Phase 02 (positioning & content):** P0 content fixes done; FAQ expansion and client-work section open (P1-03, P1-04).
- **Phase 03 (design system):** no change this round by decision D-01.
- **Phase 04 (implementation):** P0 + P1-01/P1-02 done.
- **Phase 05 (quality):** local gates green; CI pending at push.
- **Phase 06 (release):** pending CI/Deploy.

**Next exact action:** after deploy, run `npx lighthouse https://novixa.dev/ar/products/aqar --only-categories=accessibility,best-practices,seo` and record scores here; then pick P1-03 (FAQ).
