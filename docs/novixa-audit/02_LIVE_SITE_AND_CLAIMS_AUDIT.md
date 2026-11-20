# 02 — Live site and claims audit

Severity: `critical / high / medium / low`. Status: `OPEN`, `VERIFIED` (fixed and checked), `DEFERRED`, `BLOCKED`.
"Verified" here means: fixed in source, covered by a test where a pattern can be expressed, and checked on the live site after deploy (see `05_…`).

## Findings

| ID | Where | Finding | Sev. | Action | Status |
|---|---|---|---|---|---|
| WEB-001 | Footer (every page) | Pulse and Aqar carried a hard-coded **LIVE** badge; Pulse's own card said Concept. Product names drifted ("Restaurant POS", "Booking Engine"). | critical | Footer now maps `PRODUCTS` and reads the badge from `PRODUCT_STATUS_META`. Names come from the registry. Test: `Pulse is never presented as available or live`. | VERIFIED |
| WEB-002 | `/products/aqar` | "7 portals" heading, 7 role cards incl. an "Executive" role with no panel; FAQ and pricing tiers also said 7. Code has 8 role panels + public. | critical | Roles rewritten to the 8 real panels; heading/intro from `rolesHeading`; FAQ, tiers and metrics say 8. Test compares heading number with `roles.length`. | VERIFIED |
| WEB-003 | `/products/*` | Hero image overlay: «بيئة تشغيلية حقيقية» + pulsing «الخوادم مستقرة 200 OK» on every product, including Concept. Demo cards: «نشط 200 OK». | high | Overlay shows category + real status badge; demo cards say «بيانات وهمية / Synthetic data». Test forbids `200 OK` in `src`. | VERIFIED |
| WEB-004 | `/products/booking`, `/products/pulse` | Closing CTA «جاهز لنشر منظومتك **العقارية**؟» on every product. | high | Per-product `cta.heading/body`. Test: headings unique; non-Aqar Arabic headings must not mention عقار. | VERIFIED |
| WEB-005 | Product detail primary button | "Request product demo" on a Concept. | medium | Button text from status: Request a tailored demo / Book a guided demo / Register your interest / Try the tool. | VERIFIED |
| WEB-006 | `/industries`, home industries block | «مؤشرات الأداء المحققة للقطاع / Achieved Domain Metrics» over 2.5x, -30%, 80%, +24%, +40%, 100%. Arabic label «تقليل دقة الهدر» was also semantically wrong. | critical | Type changed to `measuredBy`: the metric and how it is taken, plus "we set a baseline before delivery and measure after it — we publish no figures we have not measured". | VERIFIED |
| WEB-007 | Industries "product modules" | Named non-existent products: *QR Menu Engine, Multi-Branch Inventory Sync, WhatsApp Health Bot, Loyalty Pulse, Headless Commerce, Broker Hub, Rent Collection Engine*. | high | Replaced with real products or plainly-described capabilities ("custom build"). | VERIFIED |
| WEB-008 | Ready solutions, solution categories, products | Invented outcomes: 50% faster prep, 80% fewer no-shows, +35% close rate, 95% fewer variances, 60% faster intake, 70% less admin, +40% collections, 65% less friction. | critical | Rewritten as concrete, non-numeric outcomes. Test: `an invented outcome percentage`. | VERIFIED |
| WEB-009 | DualEngine, services, insights | "Save over 60%" / «توفير أكثر من 60%». | high | "Costs far less than a ground-up build, because the foundation already exists." Test: `a cost-saving percentage`. | VERIFIED |
| WEB-010 | Work / home case studies | Panel heading «الأثر المقاس على العمليات والعملاء / Operational Impact Metrics» over +42%, +65%, 85%, «رضا المرضى **الموثق** 98%». Aura challenge narrated a fictional clinic as fact ("Aura Medical experienced a 35% no-show rate"). Black Spider "We built…" in past tense. | critical | Heading now «أرقام محاكاة للسيناريو — ليست نتائج عميل»; card chip «سيناريو توضيحي»; narratives start "Demo/Concept/Prototype scenario:"; "documented" removed. The detail page already carried a disclaimer. | VERIFIED |
| WEB-011 | Home hosting section | English-only strip inside Arabic pages: "Cloud Edge — Yemen & GCC Region", "Monitoring — Continuous 24/7", "TLS 1.3 Strict", "Daily Encrypted". The region claim is false (one VPS). Pillars: "100% isolation", "Zero-Data-Loss", "one-click disaster recovery", "GCC data sovereignty compliance". | critical | Strip replaced by four facts true of this site's own pipeline, localized: HTTPS+HSTS · nightly and pre-release backups · automated release after tests · health check after every release. Pillars rewritten without absolutes. | VERIFIED |
| WEB-012 | Maintenance section | "Triage within < 2 hours … 24/7 telemetry". | high | "Response times and monitoring scope are written into the service agreement." Test: `a round-the-clock monitoring promise`. | VERIFIED |
| WEB-013 | Many pages | "Deployed in 5–14 days" as a fact. | medium | Kept only as **"target for a standard setup"** next to solutions that have a demo; elsewhere "days to weeks, depending on scope". Owner to confirm the number (DEC-003). | VERIFIED (qualified) |
| WEB-014 | Restaurant product | Advertised QR table ordering, cloud POS, wireless printing, ingredient inventory, multi-branch, offline-first. The demo (`pizza-demo`) shows order-ahead + KDS + manager tools. | high | Feature list now matches the demo; extras offered as scoped development. Demo labelled "sample restaurant with synthetic data". | VERIFIED |
| WEB-015 | Muhajim | "Repository available for community audit" — repo is private. | medium | Removed. | VERIFIED |
| WEB-016 | Admin quick-reply email template | Sent to real leads: "built for rapid deployment within 5–14 days, offering 100% code ownership". | medium | Rewritten to "typically go live in days to weeks depending on scope, with clear data ownership". | VERIFIED |
| WEB-017 | Footer service links | All seven pointed to `/services`. | low | Each links to `/services/{slug}`; all 8 services listed. | VERIFIED |
| WEB-018 | Several components | `text-slate-500` used for text (4.24:1, under the AGENTS.md floor). | low | Replaced in the files touched (product detail, products section, dual engine). Remaining instances are tracked as BACKLOG-A11Y-01. | PARTIAL |

## Claims register (what may be published)

| Claim | Status | Wording now |
|---|---|---|
| 5–14 business days | Target, owner-supplied, not measured | "Target for a standard setup: 5–14 business days" on Restaurant/Property; nowhere as a guarantee |
| 60% savings | Removed | — |
| Product outcome % (any) | Removed | Qualitative outcome |
| 24/7 monitoring | Removed | "Automated health checks after every release and at regular intervals" |
| Nightly backups, backup before each release | True for novixa.dev (deploy/README.md, `deploy.sh`) | Kept |
| HTTPS + HSTS | True (live response header `strict-transport-security: max-age=63072000; includeSubDomains; preload`) | Kept |
| TLS 1.3 / DDoS | Provided by Cloudflare in front of the site | Phrased as "routed through a CDN that absorbs denial-of-service attacks" |
| Data sovereignty / GCC region | False for current hosting | Removed |
| Code/IP ownership | Contractual promise | Kept where it is a contract term; "100%" fluff left in a few service blurbs (low) |
| Case-study figures | Simulated | Labelled "simulated scenario figures — not client results" on card and detail |
