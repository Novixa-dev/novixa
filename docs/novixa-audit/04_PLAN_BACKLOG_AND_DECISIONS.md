# 04 — Positioning, plan, backlog and decisions

## Positioning (unchanged in substance, sharpened in use)

> **نوڤيكسا تبني الأنظمة التي تجعل أعمالك تعمل بشكل أفضل** — engineering company in Mukalla, Hadramout, serving Yemen, Saudi Arabia and the GCC with four paths: custom engineering, configurable solutions, own products, and deployment/hosting/support.

The positioning was sound. What undermined it was proof: claims ran ahead of evidence. The decision this round was **not to redesign** the visual system (it holds 100/100/100 on accessibility, best practices and SEO, and AGENTS.md documents deliberate choices) but to make every claim match the evidence and to make product readiness impossible to misstate.

## Product taxonomy (implemented)

| Status | Meaning | Shown as | Primary action |
|---|---|---|---|
| `AVAILABLE` | Orderable, public demo online | متاح · ديمو حي | Open the demo / Request a tailored demo |
| `FREE` | Free public tool | مجاني · متاح الآن | Try the tool |
| `GUIDED_DEMO` | Orderable, shown in a guided session | عرض موجّه | Book a guided demo |
| `CONCEPT` | In discovery, no working build | مفهوم | Register your interest |

Single source: `src/lib/product-status.ts`. Consumers: product cards (home + `/products`), product detail eyebrow/badge/CTA, footer, admin content-store seed.

## Backlog

| ID | Pri. | Task | Acceptance | Status |
|---|---|---|---|---|
| P0-01 | P0 | Unify product statuses (footer/cards/detail) | Pulse never "live"; test passes | DONE |
| P0-02 | P0 | Aqar role count = code | 8 + public; test compares count | DONE |
| P0-03 | P0 | Remove fake "200 OK" / "live environment" | No `200 OK` in `src` | DONE |
| P0-04 | P0 | Per-product CTA | Unique headings; no real-estate wording outside Aqar | DONE |
| P0-05 | P0 | Remove invented outcome % and "achieved" labels | Tests for % patterns pass | DONE |
| P0-06 | P0 | Case-study figures labelled simulated on every surface | Card + panel + detail | DONE |
| P0-07 | P0 | Hosting strip: no false region / 24/7 | Facts only, localized | DONE |
| P1-01 | P1 | Restaurant copy = demo | Features match `pizza-demo` | DONE |
| P1-02 | P1 | Solutions: honest demo availability | `demoAvailable` true only with a demo | DONE |
| P1-03 | P1 | Plain-language FAQ: price formation, ownership, hosting, after launch | 7 new Q&A in AR/EN on `/faq`; 4 overstated answers corrected via migration 4 (only if unedited in admin) | DONE |
| P1-04 | P1 | Client work section (Hadramout Center, HRC) | Owner permission + approved facts | BLOCKED (DEC-001) |
| P1-05 | P1 | Real product screenshots from the demos on product pages | 4 real captures (aqar-demo, aqar-demo2, pizza-demo, muhajim) in a browser frame with "synthetic data" caption; Booking/Pulse show an honest no-screenshot panel; 4.9 MB of stock photos and the fake-dashboard generator removed; re-capture with `node scripts/capture-product-screenshots.mjs` | DONE |
| BACKLOG-A11Y-01 | P2 | Replace remaining `text-slate-500` used on text | grep returns only icon/divider uses | OPEN |
| P2-01 | P2 | Arabic long-form insights (2 → 6+) | 6 articles (2 rewritten, 4 new): build-or-buy, Arabic-first, how novixa.dev ships, WhatsApp-to-system, questions before signing, multi-tenant isolation; headings/lists rendering; ADR card only where it serves the article | DONE |
| P2-02 | P2 | `noindex` or canonical for `novixa-work-os.novixa.dev` root and `hrc.novixa.dev` | Owner decision, other repos | BLOCKED (DEC-002) |
| P3-01 | P3 | "Lab" page for side projects (Hakeem Games, Chronoscope) | Only if owner confirms ownership and wants them shown | BLOCKED (DEC-004) |

## Decisions taken (with alternatives)

- **D-01 Keep the visual system.** Alternative: full redesign as the master prompt allows. Rejected for this round: the credibility defects were in content, not layout; a redesign would add risk to a site that passes its quality gates, and the owner can commission it separately.
- **D-02 Status lives in data, presentation in one map.** Alternative: keep `statusLabel` strings per product. Rejected: free-text labels are how the footer and card diverged.
- **D-03 Qualify 5–14 days, don't delete it.** Alternative: remove all timelines. Rejected: buyers need an order of magnitude, and the owner chose that figure; it is now stated as a target for a standard setup, next to products that have demos.
- **D-04 Industries show "what we measure", not results.** Alternative: delete the card. Kept because it tells a buyer how success will be judged, which is useful and honest.
- **D-05 Work on `main` via a worktree.** The owner's main checkout has unstaged deletions and an untracked `todo/`; switching it would risk that work. The worktree started from `origin/main` and pushes to `main` directly, as the owner asked.

## Open questions for the owner

| ID | Question | Why it matters |
|---|---|---|
| DEC-001 | Do Hadramout Center (historical studies) and HRC (Al-Ahgaff research center) permit being shown as client work? Which facts may be public? | They are Novixa's strongest real proof, and they are two different clients. |
| DEC-002 | Canonical hosts: should `hrc.novixa.dev` stay indexable? Should the WorkOS root be `noindex`? | Duplicate brand/title surfaces and possible competition with a client's own domain. |
| DEC-003 | Is 5–14 business days the real standard setup time for Restaurant and Aqar? | Published as a target; needs the owner's confirmation. |
| DEC-004 | Are Hakeem Games and Chronoscope Novixa properties, and should the corporate site mention them? | Consumer content; not added without confirmation. |
| DEC-005 | Is Novixa Booking a real build that can get a public demo? | It is currently "guided demo" with no public instance. |
