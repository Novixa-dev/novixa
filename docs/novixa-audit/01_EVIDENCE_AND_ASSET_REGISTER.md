# 01 — Evidence and asset register

**Verified:** 2026-11-21 (UTC+3) · **Tools:** `curl` (status, redirects, `<title>`, meta robots, `<h1>`), GitHub API via `gh`, local repository reads.
Evidence types follow the master prompt: `LIVE_HTTP`, `REPO_CODE`, `REPO_DOC`, `OWNER_PROVIDED`, `SEARCH_RESULT`, `INFERENCE`, `UNVERIFIED`.

## 1. Baseline

| Item | Value |
|---|---|
| Repository | `Novixa-dev/novixa` (public) — confirmed corporate site, not a product repo |
| Base commit | `295f480` = `origin/main` = the version reported by `https://novixa.dev/api/health` |
| Stack | Next.js 15 App Router, React 19, TypeScript, Tailwind v4, PostgreSQL (leads + admin content), Playwright, Vitest |
| Deploy path | push to `main` → `CI` (typecheck, lint, unit + Postgres integration, build, E2E) → `Deploy` (`workflow_run`, GHCR image, SSH, blue/green `deploy.sh`, health gate, Cloudflare public check) |
| Live health at start | `{"status":"ok","version":"295f48018ae6","database":"ok","store":"postgres","mail":"smtp"}` |
| Pre-existing user changes | The owner's main checkout (`D:/novixa-work/novixa`) has unstaged deletions of `novixa-images-to-use/` and an untracked `todo/` folder. **Not touched.** Work was done in a separate worktree based on `origin/main` and pushed to `main`. |

## 2. Subdomain audit (LIVE_HTTP)

| Host | Status | Title / H1 (abridged) | robots | Classification | Confidence |
|---|---|---|---|---|---|
| `novixa.dev` | 307 → `/en` or `/ar` by language negotiation | Corporate site | index | Corporate site | High |
| `aqar-landing-page.novixa.dev/ar` | 308 → `/ar`, 200 | «نوڤيكسا عقار — منصة عقارية… تبدأ من 500$», description: «8 لوحات تشغيل حسب الدور» | index | Product marketing page (Aqar) | High |
| `aqar-demo.novixa.dev` | 200 | «نوفيكسا عقار \| عقارات في اليمن» | noindex | Product demo (Aqar) | High |
| `aqar-demo2.novixa.dev` | 200 | (second themed Aqar demo) | — | Product demo (Aqar) | Medium |
| `pizza-demo.novixa.dev` | 200 | «بيتزا نوڤا — اطلب واستلم مسبقاً», description says «عنوان تجريبي لأغراض العرض» | noindex | Product demo (Restaurant), synthetic venue | High |
| `muhajim.novixa.dev` | 200 | «مُحجِّم — تغيير مقاس وضغط وتوضيح الصور… داخل المتصفح» | — | Free public tool (image utility) | High |
| `hakeem-games.novixa.dev` | 200 | «ألعاب حكيم — ألعاب عربية مجانية لأندرويد والمتصفح: صيد، دومينو، ألغاز، إنجليزي» | index | **Consumer games portal** (four Arabic mobile/browser games). Not a B2B product. | High (function); ownership UNVERIFIED |
| `chronoscope.novixa.dev/ar` | 307 → `/ar`, 200 | «كرونوسكوب — دليل عربي مستقل لاختيار الساعات الذكية» | — | **Arabic smartwatch buying guide / content site**. Not a time/history tool. | High (function); ownership UNVERIFIED |
| `hadramout-center.novixa.dev/ar` | 307 → `/ar`, 200 | «مركز حضرموت للدراسات التاريخية والتوثيق والنشر — أرشيف رقمي مفتوح» | **noindex, nofollow, noarchive** | Client platform, **review build** (matches the 2026-11-06 handover note) | High |
| `hrc.novixa.dev/ar` | 307 → `/ar`, 200 | «مركز بحوث حضرموت — مركز علمي تابع لجامعة الأحقاف، تأسس 2013» | **index, follow** | Client website for a **different institution** (Hadramout Research Center, Al-Ahgaff University) | High |
| `novixa-work-os.novixa.dev` | 200 | Root page reuses the corporate title «نوڤيكسا \| Novixa — هندسة البرمجيات…» | — | Internal platform; public root is a company page | Medium |

### Findings from the subdomain audit

- **ASSET-001 (high):** `hadramout-center` and `hrc` are **two different clients**, not an old and a new version of one site. The audit brief assumed one client with two builds; the live titles show the *Hadramout Center for Historical Studies, Documentation and Publishing* and the *Hadramout Research Center* (Al-Ahgaff University). Any case study must name them separately and only with permission.
- **ASSET-002 (medium):** `hrc.novixa.dev` is `index, follow` on a `novixa.dev` subdomain. If the client has (or will have) its own domain, this host will compete with it in search. Owner decision: canonical host + 301, or `noindex` until launch. Not changed here (out of scope: another repository).
- **ASSET-003 (medium):** `novixa-work-os.novixa.dev` serves a page titled exactly like the corporate homepage. That is a duplicate-title/duplicate-brand surface on a second host. Recommend `noindex` on that root or a distinct title. Not changed here (other repo).
- **ASSET-004 (info):** Hakeem Games and Chronoscope are consumer content properties. They do not fit the B2B product shelf and are **not added** to the corporate catalogue. Owner to confirm ownership and whether they belong under a "Lab / side projects" heading.

## 3. Aqar role count (REPO_CODE)

`gh api repos/Novixa-dev/novixa-aqar/contents/app/Providers/Filament` lists nine panel providers:
`Admin, Agent, App, Buyer, Contractor, Landlord, Seller, Staff, Tenant`.
`App` is the public panel. So: **8 signed-in role dashboards + 1 public portal**. The README says the same ("9 role-specific panels … and a public App panel") and the landing page says "8 لوحات تشغيل". The corporate site said 7 and listed an "Executive & Owner" role that has no panel of its own. **Fixed** — see `02_…` WEB-002.

The Aqar README also states the code is **"READY FOR DEMO — NOT YET CONFIGURED FOR PRODUCTION"**. The corporate site now labels Aqar *"Available to order — public demo online"*, which is true (it is sold per client and set up per deployment) without claiming a production SaaS.

## 4. Product registry (source of truth: `src/content/data.ts` → `PRODUCTS`)

| Product | Status (new) | Public build | Evidence | Notes |
|---|---|---|---|---|
| Novixa Aqar | `AVAILABLE` | `aqar-demo`, `aqar-demo2`, landing | REPO_CODE, LIVE_HTTP | 8 roles + public portal |
| Novixa Restaurant | `AVAILABLE` | `pizza-demo` (synthetic venue) | LIVE_HTTP, REPO_DOC (`pizza-demo` README) | Rewritten to what the demo does: order-ahead, pickup time, KDS, manager tools, cash/transfer. QR table ordering, multi-branch POS and inventory removed from the feature list; offered as scoped extra development. |
| Novixa Booking | `GUIDED_DEMO` | none | No public demo found | "80% no-show drop" removed; reminders/deposit stated as "channel/method agreed at setup" |
| Novixa Pulse | `CONCEPT` | none | REPO_DOC (generic starter README) | Was "LIVE" in the footer. Copy now says "no working release yet; proposed scope, not shipped features" |
| Muhajim | `FREE` | `muhajim.novixa.dev` | LIVE_HTTP | "Repository available for community audit" removed — the repo is private |

**Not on the corporate shelf (deliberately):** Kitchen-POS / Novixa Serve (no verified signed installer), WorkOS and Free Marketing Agent (internal tools), Hakeem Games and Chronoscope (consumer content, ownership unconfirmed), Hadramout Center and HRC (client work pending permission).

## 5. Ready solutions (`READY_SOLUTIONS`)

| Solution | Before | After |
|---|---|---|
| Restaurant, Property | `demoAvailable: true`, "Ready in 5–14 days" | Live demo badge; "Estimate: 5–14 business days for a standard setup" |
| Booking | `demoAvailable: true` | Guided demo; timeline "after the guided demo" |
| CRM, Inventory, Clinic, School, Operations hub | `demoAvailable: true`, "Ready in 7–14 days" | `demoAvailable: false`, badge "Built on request", timeline "after scoping" |
