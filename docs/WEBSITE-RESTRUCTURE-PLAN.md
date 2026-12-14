# ZedOps Website Restructure & Campaign Readiness: Plan

Branch: `feature/website-restructure-epec` (from `origin/main` @ `2fd9d28`, no upstream set)
Status: **Phases 2–4 implemented on this branch (frontend). Decisions D1–D9 taken at their defaults.** See "Implementation status" below.

## Implementation status (2026-12-14)

| Area | Status | Where |
|---|---|---|
| Suite configuration (verified capabilities only) | Done | `src/data/productSuites.ts`, `src/types/productSuite.ts`, `src/config/productRoutes.json` |
| `/products/` hub + 4 suite pages + Enterprise | Done | `src/pages/ProductsHubPage.tsx`, `ProductSuitePage.tsx`, `src/components/product/*` |
| Nav (Products / Solutions / Resources / Company), mega menu, mobile drawer, footer | Done, data-driven | `src/data/navDropdownMenus.ts`, `MegaMenu.tsx`, `Navbar.tsx`, `Footer.tsx` |
| Module pages re-parented (breadcrumb to suite); workforce + punch-list now prerendered | Done | `ModuleLandingTemplate.tsx`, `platformFeatures.ts` |
| Removed unverified claims: change orders, submittals (GC page) | Done | `platformFeatures.ts`, `moduleLandingContent.ts`, persona pages, Zed specialists |
| Homepage restructure (§5) | Done | `src/pages/Home.tsx`, `HomeHero`, `HomeProductTour`, `src/data/homeFaqs.ts` |
| Single demo destination `/demo/` (form → Cal.com → confirmed only on `bookingSuccessfulV2`) | Done | `src/pages/DemoPage.tsx`, `CalInlineEmbed.tsx` |
| Lead v2 fields + legacy fallback (`VITE_LEADS_V2`) | Done (frontend) | `src/lib/leads.ts`, `leadSchema.ts`, `LeadCaptureForm.tsx` |
| Campaign pages `/lp/<slug>/` (5, en + ar, noindex/follow, out of sitemap) | Done | `src/pages/CampaignPage.tsx`, `src/data/campaigns.ts`, `src/config/campaignRoutes.json` |
| Conversion events + spec | Done | `src/lib/analytics.ts`, `docs/ANALYTICS-EVENTS.md` |
| SEO: routes, sitemap exclusion, OG cards, JSON-LD, llms.txt | Done | `scripts/lib/routes.mjs`, `prerender.mjs`, `generate-og.mjs`, `generate-sitemap.mjs`, `public/llms.txt` |
| Translation report at build (`dist/i18n-missing.json`) | Done | `src/i18n/index.ts`, `scripts/prerender.mjs` |
| Internal link check (`npm run check:links`, in PR CI) | Done | `scripts/check-links.mjs`, `.github/workflows/ci.yml` |
| Translations for new copy (ar/fr/es/tr) | Drafted, **needs native review before merge** | `src/i18n/*.ts` |
| Strapi lead schema, dedupe, notifications, Cal webhook (§11) | **Not started: repo not available here (D9)** | `zedops-kb-api` |
| Real screenshots for Zed-SC / Zed-FC / Enterprise, product videos, brochures | **Blocked on assets (§14)** | — |
| CSP (report-only), Consent Mode v2, `/solutions/industries/` page | P1/P2, not started | — |
Scope guard: **no pricing changes.** `HIDE_PRICING` and the commented-out `/pricing` route stay exactly as they are.

> ⚠️ Every push to `main` deploys to production (`deploy-pages.yml`), so this branch merges to `main` only on explicit approval. Use the PR's CI run (`ci.yml`) and a local `npm run build && npm run serve` for review.

See `docs/ARCHITECTURE.md` for the current architecture. This plan only covers what changes.

---

## 0. Decisions needed before Phase 2

These change copy or scope. Defaults are in **bold**.

| # | Decision | Why it matters | Options |
|---|---|---|---|
| D1 | **Primary CTA: "Book a demo" replaces "Request early access"** | ~20 CTAs and the nav button send people to `/early-access` (an application form). The brief wants Book a Demo. | **a) Book a Demo becomes primary and `/early-access/` stays as a secondary "pilot programme" page**; b) keep early access as primary |
| D2 | How to present capabilities that do **not exist** in the product: Subcontracts, Submittals, Change Orders (stub page only), Return *Request* | The brief lists them under SC/FC. The audit shows they are missing. The no-fabrication rule applies. | **a) Omit them, list them on `/roadmap/` only**; b) show them with a "Planned" badge on suite pages |
| D3 | Meaning of "RR" | In the product, **RR = Reserve Request**. Returns exist as Material Issue Return and Purchase Return transactions. | **Use "MR, TR, PR, Reserve Request" and list returns under Inventory** |
| D4 | Standalone claim | In the product every suite needs **Zed Core + Projects** enabled (tenant flags). Takeoff and Estimation also sit under the `project_management` module flag. | **"Every suite runs on Zed Core (Directory, Projects, Settings, Approvals). Start with one suite and add others on the same project record."** Packaging must be confirmed by the business. |
| D5 | "Contract" in Zed-FC | Only a **Contract Obligations register** exists (AI-suggested obligations, owners, completion). There is no contract value, SOV or variations. | **Present it as "Contract obligations"** |
| D6 | "Safety" in Zed-SE | Incidents + AI safety triage + weekly safety brief. No permits, JSA or toolbox talks. | **"Incident management and AI safety triage"** |
| D7 | Translation release | New copy needs ar, fr, es and tr. The rule is that unreviewed translations are not published. | **a) Ship en + reviewed ar. fr/es/tr get draft translations but are switched to `noindex` in `src/config/seoLangs.json` until reviewed**; b) block the release until all four are reviewed |
| D8 | CRM | No CRM is selected. Strapi (`zedops-kb-api`) already stores leads. | **Strapi is the lead system of record (status, owner, notes), with an outbound-webhook adapter for a future CRM** |
| D9 | Strapi repo access | `zedops-kb-api` is **not on this machine**. Lead schema changes, dedupe, notifications and the Cal webhook all live there. | Share the repo or an owner, or this plan only delivers the frontend half plus a backend spec |

---

## 1. Existing architecture audit (summary)

What already works and stays:

| Area | Current state |
|---|---|
| Build | Vite → SSR bundle → `prerender.mjs` (≈172 route files) → OG cards → asset hashing. `check:seo` guards title/description drift. |
| Routes | `App.tsx` (wouter, lazy pages) plus `scripts/lib/routes.mjs` as the SEO source of truth. Module routes are derived by regex from `platformFeatures.ts`. |
| Nav | `src/data/navDropdownMenus.ts` (MEP variant live). `MegaMenu.tsx` **hard-codes a layout per menu key** (Platform destructures exactly 4 sections). Mobile drawer is a `<details>` list. |
| Module pages | `/platform/module/:id`: `ModuleLandingTemplate` (Hero → Capabilities → Workflow tabs → Before/After → Connected → CTA), plus bespoke `EstimationLanding` and `PlanningScheduleLanding`. Section components in `ModuleSections.tsx` take plain props and are already reused by 5+ pages. |
| Home | 14 sections. Every product visual is an **illustrative mock**. Real screenshots exist only for estimation and schedule. |
| Proof | `METRICS = []`, `TESTIMONIALS = []`. Samples are gated by `SHOW_SAMPLE_PROOF` (dev / `--mode samples`). Logos are never bundled. ✅ Keep. |
| Leads | 3 forms (contact, early_access, roadmap) → `POST kb-api/api/leads/submit`. Honeypot, fill-time check, UTM + referrer from sessionStorage. HTML-only validation. |
| Demo | Cal.com inline embed (`hello-zedops/demo`), only on `/contact?topic=demo`. No prefill, no metadata, **no booking events**, loads regardless of consent. |
| Analytics | GA4 loads after consent. **Only `page_view` exists today. No conversion events.** |
| Security headers | nosniff, Referrer-Policy, XFO, HSTS. **No CSP, no Permissions-Policy.** |
| i18n | 5 languages, `t()` keyed by English, ~2,070 lines per dictionary, **no missing-key check**. RTL handled with logical utilities and `dir="ltr"` mock wrappers. |

### Defects found during the audit (fix in P0)
1. `/platform/module/workforce-intelligence` and `/platform/module/punch-list` are linked from the nav and Home but **never prerendered or included in the sitemap**. Their data lives in `extraSections` inside `ModuleLandingTemplate.tsx`, which `routes.mjs` does not read.
2. "Tasks resolution" (nav and Home) links to `/platform/module/projects`, a page that is not about tasks.
3. `platformFeatures.ts` → finance lists **"Change orders"**, which is a stub in the product. "Multi-currency" is unverified.
4. MegaMenu says **"Ten modules"**, but the data defines 14 module ids.
5. The Resources CTA `href: "#"` (not rendered today, but it is dead data). `mobileNavLinks*` arrays are dead code.
6. `HIDE_HOME_RESOURCES_SECTION` is unused. The `siteFocus.ts` comment claims the Footer reads the flags, but it doesn't.
7. "Request a demo" goes to `/early-access`, "Book a demo" goes to `/contact?topic=demo`, and `HomeIndustries` "Request a demo" goes to `/contact`. Three destinations for one intent.
8. `GCPage` contains an unattributed composite "quote". The EarlyAccess FAQ promises "founding-customer pricing" (pricing copy: **flag only, do not edit** without approval).
9. Dead code: ~600 KB of `*Landing.tsx`, `dashboards/*`, `PricingPage`/`PlatformPage`, and `UseCases.tsx` (hot-links Unsplash). Out of scope except for salvaging Tasks copy from `tasksResolutionPage.ts`.

---

## 2. Gap analysis (brief vs. site vs. product)

| Brief requirement | Site today | Product reality | Gap / action |
|---|---|---|---|
| 4 suites + Enterprise | Modules only, no suites | Tenant flags `project_management`, `supply_chain`, `finance`, `daily_logs`, `core`, `ai` | New suite layer (config + pages). Suites ≠ flags 1:1 (see §4). |
| EPEC lifecycle | 7-stage `HomeStages` (pre-con → closeout) | Covered | New EPEC visual, reusing the `HomeStages` mechanics |
| `/products/*` pages | None | — | 5 pages + `/products/` hub |
| Campaign pages | None | — | `CampaignLandingTemplate` + `/lp/<slug>/` |
| Lead fields (job title, suite interest, requirement, landing page, timestamp) | Partly (role, topic, message) | Strapi schema unknown | Frontend + **Strapi schema change (D9)** |
| CRM workflow and statuses | None | — | Strapi-based (D8) |
| Demo booking with suite, attribution, completion | Bare embed | Cal.com supports prefill, `metadata[...]` and `bookingSuccessfulV2` (**verify against the account**) | Dedicated `/demo/` flow |
| Conversion events (11) | 0 | — | `trackEvent()` + event spec |
| Real product screenshots and videos | 2 screenshots, decorative hero loop | Product exists on stage | **Asset production (§14)**. This blocks quality, not structure. |
| Trust (security, onboarding, support) | `/security/`, `/about/` | SOC 2 / ISO listed as *planned* | Trust band + Implementation & Support section. No new claims. |
| Products / Solutions / Resources / Company nav | Platform / Solutions / Built for you / Resources / Company | — | Restructure data + MegaMenu |
| Resources: walkthroughs, videos, case studies, KB, help center | Blog, Docs (docs.zedops.com), Roadmap | No videos, no case studies | Show only items that have content (no empty pages) |
| Partners | None | — | Omit |
| By Industry page | Only the `HomeIndustries` section | — | P1: `/solutions/industries/`, or link to the section until then |

---

## 3. Proposed information architecture

```
/                                   Home (restructured)
/products/                          Products hub (EPEC overview, 4 suites + Enterprise + Zed AI + Core)   [new]
/products/pre-construction/         Zed-PC                                                                [new]
/products/supply-chain/             Zed-SC                                                                [new]
/products/site-execution/           Zed-SE                                                                [new]
/products/financial-control/        Zed-FC                                                                [new]
/products/enterprise/               ZedOps Enterprise                                                     [new]
/zed-ai/                            Zed AI (kept)
/platform/module/:id/               Module detail pages (kept, re-parented under a suite via breadcrumb)
/solutions/                         All capabilities (kept)
/solutions/industries/              By industry                                                           [new, P1]
/how-we-help/{company,team,role,project-stage}/   By company / department / role / stage (kept, relabelled)
/who-we-serve/*                     Personas (kept)
/demo/                              Book a demo (form → calendar → confirmation)                          [new]
/lp/<campaign-slug>/                Campaign pages (noindex, minimal nav)                                 [new]
/blog/, /roadmap/, /security/, /about/, /contact/, /early-access/, /privacy/, /terms/   (kept)
```

No existing URL is removed, so **no redirects are needed**. `/early-access/` stays (D1).

### Navigation

| Menu | Items → target |
|---|---|
| **Products** | Pre-Construction (Zed-PC) → `/products/pre-construction/` · Supply Chain (Zed-SC) → `/products/supply-chain/` · Site Execution (Zed-SE) → `/products/site-execution/` · Financial Control (Zed-FC) → `/products/financial-control/` · ZedOps Enterprise → `/products/enterprise/` · Zed AI → `/zed-ai/` · footer link "All modules" → `/solutions/` · CTA "Explore products" → `/products/` |
| **Solutions** | By Industry → `/solutions/industries/` (P1; until then `/#industries`) · By Company → `/how-we-help/company/` · By Department → `/how-we-help/team/` · By Role → `/how-we-help/role/` (+ persona cards from "Built for you") · By Project Stage → `/how-we-help/project-stage/` |
| **Resources** | Blog → `/blog/` · Knowledge Base / Help Center → `https://docs.zedops.com/` (one item until they are separate sites) · Product Roadmap → `/roadmap/` · *Product Walkthroughs, Videos, Case Studies: hidden until content exists* (data entries with `hidden: true`) |
| **Company** | About Us · Security & Compliance · Contact Us · (Partners omitted) |
| **Actions** | **Book a Demo** → `/demo/` (primary) · Contact Sales → `/contact/?topic=sales` · Log In → `https://app.zedops.com/login` |

"Built for you" folds into Solutions → By Role, which takes the nav from 5 top keys to 4.

---

## 4. Product-to-module mapping (verified against `origin/stage`)

Legend: ✅ exists · 🟡 partial (word carefully) · ❌ missing (omit or roadmap per D2)

### Zed-PC: Pre-Construction ("From drawing to tender")
| Capability | Status | Website wording | Module page | Tenant flag |
|---|---|---|---|---|
| Takeoff | ✅ | Drawing register, sheet measurement, formulas, packages, revision comparison, AI measurement suggestions | `estimation` | `project_management.estimation` (+ `ai.takeoff_extract`) |
| Estimation / BOQ | ✅ | BOQ with bulk import, Library rates (labour, material, productivity, overhead), publish to budget | `estimation` | `project_management.estimation`, `core.library` |
| Proposal | ✅ | Proposal editor from the estimate, templates, Word export | `estimation` | same |

### Zed-SC: Supply Chain ("Connected procurement and material accountability")
| Capability | Status | Wording |
|---|---|---|
| Requests | ✅ | Material (MR), Transfer (TR), Purchase (PR), Reserve (RR) requests, plus configurable request types (D3) |
| Procurement | ✅ | RFQs, vendor quotations (incl. vendor portal entry), comparison, AI quote extraction |
| Commitments: Purchase Orders | ✅ | POs, vendor invoice review, allocation, payments, retention release |
| Commitments: Rate contracts | ✅ | Framework/rate agreements with vendors |
| Commitments: Subcontracts | ❌ | D2 |
| Material Management | ✅ | Material master, delivery notes, GRN, issues and returns, purchase returns, physical verification, activity log |
| Submittals | ❌ | D2 (the current site doesn't claim it, so keep it that way) |
| Inventory | ✅ | Stock by warehouse, valuation, stock counts, transactions |
| Vendor portal | ✅ | RFQ invitations, quotes, PO view, invoice upload, shipments |
| Approval workflows | ✅ | Multi-step workflow templates |

### Zed-SE: Site Execution ("Visibility and accountability across every construction site")
| Capability | Status | Wording |
|---|---|---|
| Planning & Scheduling | ✅ | Activities, Gantt, look-ahead, dependencies, AI schedule-risk |
| Daily Intelligence | ✅ | Daily logs (work, people, equipment, materials, conditions, sign-off), dashboard, AI-drafted logs |
| Workforce | ✅ | Time cards with geofenced sites, attendance, leave, workforce requests, WPS/Mudad payroll files *(flag sits under `core`)* |
| Safety | 🟡 | Incident management, AI safety triage, weekly safety brief (D6) |
| Quality | ✅ | Template-based inspections and observations, PDF reports |
| Snag management | ✅ | Quick snags, walkthroughs, import, closeout tracking |
| Tasks (formerly "Tasks resolution") | ✅ | Task dashboard, assignment, performance analytics. **Placed in Zed-SE** and shared with the AI action items. |
| Mobile | ✅ | Daily logs, requests, approvals, tasks, time cards, punch, inspections, incidents, Zed chat |

### Zed-FC: Financial Control ("Project cost visibility and financial accountability")
| Capability | Status | Wording |
|---|---|---|
| Budget | ✅ | Budget by cost code, from the estimate or manual, plus revisions |
| Commitment integration | 🟡 | Committed cost from **POs** (subcontracts ❌), actuals, payment-request cost |
| Contract | 🟡 | Contract obligations register (D5) |
| Invoice | ✅ | Client invoices, vendor invoices (via PO), payment requests, advance payments, retention |
| Direct / indirect cost | ✅ | |
| Change orders | ❌ | Stub. **Remove from `platformFeatures.ts` finance** (defect 3) |
| Budget alerts | ✅ | AI budget alerts (scheduled job) |

**Lifecycle message for FC:** Estimation publishes the budget (PC), POs commit cost against it (SC), field progress, payment requests and invoices land actuals (SE/FC). Control runs from the first estimate onward, not after execution.

### Shared foundation
- **Zed Core:** Directory (employees, vendors, clients, contractors), Projects, Roles & permissions, Settings, Approvals (maker-checker, workflows), Documents, Reports & bulk export, Dynamic forms.
- **Zed AI** (only shipped features): Copilot chat with actions (draft daily log, brief), Briefs (scheduled, safety, snag, portfolio), writing assist, extraction (quotes, photos, takeoff, contract obligations), scheduled risk jobs (schedule delay, material forecast, budget alerts), admin controls and BYO provider keys.

### Enterprise
All four suites + Core + AI on one project record. Adoption paths: **one suite → several suites → full platform**, always on Core (D4). No pricing.

### Existing module pages → suite parent (breadcrumb + "Part of Zed-XX" chip)
`estimation` → PC · `supply-chain` → SC · `planning-execution`, `daily-intelligence`, `workforce-intelligence`, `quality-safety-closeout`, `punch-list` → SE · `finance` → FC · `core`, `projects`, `platform-access`, `settings`, `information-management`, `reporting-exports` → Core.

---

## 5. Homepage wireframe

```
┌ Navbar: Products ▾  Solutions ▾  Resources ▾  Company ▾        Log in  [Book a demo] ┐
1  HERO        "One platform. Every stage of construction execution."
               sub: Connect pre-construction, supply chain, site execution and financial control…
               [Book a demo]  [Explore products]        (keep HeroVideoBand; drop "1/3/5/10" tiles → EPEC chips)
2  PAINS       MEP/EPC pain points (HomeChallenges, tightened to 6)
3  EPEC        Estimate → Procure → Execute → Control   (new EpecLifecycle; each node = suite link)
4  SUITES      4 suite cards: code, focus line, 3 key modules, "Explore Zed-XX →"   (new SuiteGrid)
5  ENTERPRISE  "One project record across all four" + diagram       (new EnterpriseBand, dark)
6  ADOPTION    Start with one suite → add suites → full platform (Core included)   (new AdoptionPaths)
7  WORKFLOW    Cross-suite story: Estimate → Budget → MR → RFQ → PO (commit) → GRN → Daily log → Invoice
               (HomeThreeWays mechanics, rewritten)
8  AI + CORE   Zed AI shipped features + Core foundation (HomeZedAI trimmed; HomeZedStory merged/optional)
9  INDUSTRIES  HomeIndustries (kept), id="industries"
10 PRODUCT     Real screenshots carousel/tabs per suite (new ProductScreens). Blocked on assets §14.
11 MOBILE      HomeMobile (kept)
12 TRUST       Security, data protection, access control, onboarding & support, regional presence (new TrustBand)
13 PROOF       HomeTestimonials / HomeMetrics (render only when real entries exist, unchanged gating)
14 FAQ         6–8 Qs + FAQPage JSON-LD (new shared Faq)
15 CTA         HomeCTA → Book a demo / Contact sales
└ Footer (Products · Solutions · Resources · Company · Legal) ┘
```
Removed from Home: `HomeSolutions` and `HomeFeatureGrid` (superseded by Suites; the module grid moves to `/products/`), and `HomeStages` (superseded by EPEC). `HomeLogoStrip` stays: it shows industry names, not logos.

## 6. Product suite page wireframe (`ProductSuiteLandingTemplate`)

```
Breadcrumb: Products / Zed-SC
1  Hero: code chip "Zed-SC", headline (focus), intro, [Book a Zed-SC demo] [Contact sales], real screenshot
2  Who it's for: departments + roles (chips)
3  Pains (3–5)                       → reuse ModuleComparison "before" or SplitHeader + list
4  How Zed-SC solves them            → ModuleComparison "after"
5  Modules & capabilities            → ModuleCapabilities (items from suite config, status-aware, links to /platform/module/*)
6  Workflow                          → ModuleWorkflowTabs with steps (e.g. MR → RFQ → PO → GRN → Issue)
7  Screens                           → ProductScreens (real UI), video if available (tracked)
8  Benefits (operational + business, no numbers unless sourced)
9  Adopt standalone or together      → AdoptionPaths (suite-specific "requires Core" note)
10 Works with other suites           → ModuleConnected (suite-to-suite edges from config)
11 Use cases (3)
12 Trust                             → TrustBand (shared)
13 FAQ                               → Faq + FAQPage JSON-LD
14 CTA                               → ModuleClosingCta → /demo/?suite=sc
```
Enterprise uses the same template with a `variant: "enterprise"` section list (all-suite workflow, adoption, governance/Core, AI).

## 7. Campaign page wireframe (`CampaignLandingTemplate`)

```
Minimal header: logo · [Book a demo]   (no mega menu; footer = legal links only)
1  Headline + sub (campaign-specific, region-aware) | right: SHORT lead form (name, business email, company, country, [suite preset])
2  3 pains
3  Solution: suite + 3–4 capabilities (pulled from suite config by id, no duplicate copy)
4  Real product visual
5  Benefits
6  Trust indicators (TrustBand compact)
7  Repeat CTA → form anchor / /demo/?suite=…&campaign=…
```
- Route `/lp/<slug>/`, data in `src/data/campaigns.ts`.
- **`noindex, follow`, self-canonical, excluded from the sitemap and hreflang** by default (`indexable: true` opt-in per campaign).
- Initial campaigns: `supply-chain-mep`, `procurement-saudi` (en + ar), `site-execution`, `estimation-takeoff`, `cost-control`.

---

## 8. Component reuse strategy

| Need | Reuse | New (minimal) |
|---|---|---|
| Suite/campaign sections | `ModuleSections.*` (Hero pattern, Capabilities, WorkflowTabs, Comparison, Connected, ClosingCta), `PageHero`, `SplitHeader`/`CenterHeader`, `Section`, `Container`, `GradientCard`, `TicketButton`, `GhostButton` | `ProductSuiteLandingTemplate`, `CampaignLandingTemplate` (compose existing sections) |
| FAQ | Extract `Faq` + JSON-LD from `EarlyAccessPage.tsx` | `components/shared/Faq.tsx` (EarlyAccess switches to it) |
| Lead forms | `useLeadForm`, `Honeypot`, `SubmitButton`, `FormError` | `LeadCaptureForm` (configurable fields; zod schema in `src/lib/leadSchema.ts`, since zod and RHF are already dependencies) |
| Demo | `CalInlineEmbed` | extend props: `prefill`, `metadata`, `onBooked` |
| EPEC visual | `HomeStages` sticky-index mechanics, `CornerTicks`, `DotGrid` | `EpecLifecycle` |
| Screens | `ProductShotPlaceholder` (only during dev) | `ProductScreens` (real images, `width`/`height`, lazy) |
| Trust | `/security` page copy | `TrustBand` |
| Nav | `Navbar`, `MegaMenu` | Make MegaMenu layout data-driven per key (remove the 4-section destructure) |
| ModuleLandingTemplate | — | Accept a `suite` prop for breadcrumb/chip; derive `connectedIds` from the suite config |

Not reused: `dashboards/*` and the fake-figure mocks on product pages. The brief prefers real UI; mocks stay only where explicitly captioned "Illustrative" until screenshots arrive.

---

## 9. File-level implementation plan

### Phase 2: Product architecture
| File | Change |
|---|---|
| `src/data/productSuites.ts` **new** | Typed config: `id, code, name, route, focus, objective, audience, departments, pains, solutions, capabilities[{name, summary, status, moduleId}], workflow[], benefits, adoption{requires, note}, integrations[{suite, how}], useCases, faqs, screens[], video?, seo{title, description}` + `enterprise` + `core` + `ai` entries |
| `src/types/productSuite.ts` **new** | Interfaces |
| `src/data/platformFeatures.ts` | Move `workforce-intelligence` and `punch-list` in from `extraSections` (fixes prerender). Remove "Change orders". Verify/remove "Multi-currency". Add `suite` per section. |
| `src/components/module/ModuleLandingTemplate.tsx` | Drop `extraSections`. Add suite breadcrumb/chip. `connectedIds` from config. |
| `src/data/navDropdownMenus.ts` | New Products / Solutions / Resources / Company structure. Delete dead `mobileNavLinks*` and the `#` CTA. Add `hidden` support. |
| `src/components/MegaMenu.tsx`, `Navbar.tsx` | Data-driven layouts. Primary CTA "Book a demo" → `/demo/`. Mobile drawer shows CTAs. Fix "Ten modules". |
| `src/components/Footer.tsx` | Columns: Products / Solutions / Resources / Company / Legal |
| `src/pages/ProductsHubPage.tsx`, `src/pages/ProductSuitePage.tsx` **new** | Hub + `/products/:suiteId` (`key` per suite, like `PlatformModulePage`) |
| `src/components/product/ProductSuiteLandingTemplate.tsx`, `EpecLifecycle.tsx`, `AdoptionPaths.tsx`, `ProductScreens.tsx`, `TrustBand.tsx` **new** | |
| `src/components/shared/Faq.tsx` **new** | Extracted |
| `src/App.tsx` | Routes `/products`, `/products/:suiteId`, `/demo`, `/lp/:slug`, (`/solutions/industries` P1) |
| `scripts/lib/routes.mjs` | Static `/products/` + per-suite routes generated from `productSuites.ts` (same regex/import approach as modules, or move suite SEO into a `.json` both sides read). Campaign routes with `noindex` + `sitemap:false`. |
| `scripts/generate-og.mjs` | SECTIONS: `/products` → "Products", per-suite label "Zed-SC · Supply Chain". `/lp` → "ZedOps". |
| `scripts/generate-sitemap.mjs` | Honour `sitemap:false` |
| `scripts/check-i18n.mjs` **new** + `prebuild` | Fail when a `t()` literal in new product/campaign files is missing from `ar` (warn for fr/es/tr per D7) |
| `public/llms.txt` | Add the suite structure and product URLs |

### Phase 3: Marketing site
| File | Change |
|---|---|
| `src/pages/Home.tsx` + `components/home/*` | Section order per §5. New hero copy. Remove/retire `HomeSolutions`, `HomeFeatureGrid`, `HomeStages` from Home (keep files until confirmed unused). |
| `src/data/platformFeatures.ts` / module pages | "Part of Zed-XX" links. Tasks: add `tasks` capability under SE linking to `/platform/module/planning-execution/#tasks` (or a new `tasks` module from `tasksResolutionPage.ts` copy, P2). |
| `HomeIndustries.tsx` | `id="industries"`, CTA → `/demo/` |
| All "Request a demo" / "Book a demo" CTAs (≈20 call sites, list in §1 defect 7) | → `/demo/` with `cta_location` |

### Phase 4: Lead gen and conversion
| File | Change |
|---|---|
| `src/lib/leads.ts` | `LeadForm` += `demo`, `campaign`, `enterprise`. Fields += `jobTitle`, `productInterest: SuiteId[]`, `requirement`, `campaign`, `landingPage` (first page of the session, captured with attribution), `gclid`. **Server sets timestamp.** |
| `src/lib/leadSchema.ts` **new** | zod schemas per form, business-email soft check (warn on gmail/hotmail, never block) |
| `src/components/forms/LeadCaptureForm.tsx` **new** | Short/long variants, `aria-describedby` errors, localized messages |
| `src/pages/DemoPage.tsx` **new** | Step 1 short form (→ Strapi `demo`), step 2 Cal embed prefilled + `metadata[suite, campaign, utm_*, lead_id]`, step 3 confirmation **only on `bookingSuccessfulV2`**, fallback: email + "Open in new tab" + "We'll contact you" when the embed fails to load in 10 s |
| `src/components/CalInlineEmbed.tsx` | Props `prefill`, `metadata`, `onBooked`, `onError`. Register `Cal("on", …)` listeners. |
| `src/lib/analytics.ts` | `trackEvent(name, params)` (no-op unless consented and loaded, strips PII keys by allow-list), `trackOnce(key, …)` with a sessionStorage guard |
| `src/pages/CampaignPage.tsx`, `src/components/campaign/CampaignLandingTemplate.tsx`, `src/data/campaigns.ts` **new** | |
| `src/pages/ContactPage.tsx` | `topic=sales` option. Demo topic → link to `/demo/` (keep the embed working for old links). |
| `src/pages/EarlyAccessPage.tsx`, `RoadmapPage.tsx` | Fire `lead_form_started` / `generate_lead` / `lead_form_error` |
| **Strapi `zedops-kb-api` (D9)** | Lead schema fields + status/owner/notes, dedupe, notifications, Cal webhook. See §11. **Must deploy before the frontend sends new fields** if the API rejects unknown keys. |

### Phase 5: Trust and localization
`TrustBand` copy from `/security`. "Implementation & onboarding" and "Support" blocks (content from the business). `src/i18n/ar.ts` (+ fr/es/tr drafts). Regional contact (Dubai office exists; KSA presence only if real). Localized JSON-LD (`inLanguage`). `public/_headers` CSP in report-only mode first.

---

## 10. Lead generation architecture

```mermaid
flowchart LR
  V[Visitor] -->|UTM/referrer/landing page<br/>sessionStorage| F[LeadCaptureForm<br/>contact · early_access · roadmap · demo · campaign · enterprise]
  F -->|zod validate| L[lib/leads.ts submitLead]
  L -->|POST /api/leads/submit<br/>honeypot + elapsedMs| S[(Strapi lead)]
  L -->|success| GA[trackEvent generate_lead<br/>no PII]
  F -->|demo form| C[Cal.com embed<br/>prefill + metadata lead_id]
  C -->|bookingSuccessfulV2| GA2[demo_booking_completed]
  C -.->|webhook BOOKING_CREATED/CANCELLED| S
```
Progressive qualification: required fields are **email + name + company** only. Job title, country, suite interest and requirement are optional (country is preset from the campaign/lang). Phone is optional and shown only on demo/enterprise forms.

## 11. CRM integration architecture (provider-independent)

Strapi is the system of record (D8). The Strapi changes below are a **spec for the `zedops-kb-api` owner**.

| Strapi item | Spec |
|---|---|
| `lead` fields | existing + `jobTitle`, `productInterest` (json array), `requirement`, `campaign`, `landingPage`, `gclid`, `status` enum (New, Contacted, Qualified, Demo Scheduled, Demo Completed, Pilot, Proposal Sent, Won, Lost; default New), `owner` (admin user), `submissionCount`, `lastSubmittedAt` |
| `lead-activity` **new** | `lead` relation, `type` (submission, note, call, email, demo_booked, demo_cancelled, status_change), `payload`, `at`, `by` |
| Dedupe | Same lowercased email within 30 days → append a `submission` activity and bump the count instead of creating a new lead |
| Assignment | Rule table: `productInterest` → owner (fallback sales@) |
| Notification | Strapi email plugin → owner + sales@ on New / Demo Scheduled |
| Cal webhook | `POST /api/leads/cal-webhook` (signature-verified with the Cal webhook secret) → match by `metadata.lead_id` or email → status Demo Scheduled / activity |
| Export | Admin CSV export + an `outbound` service that POSTs normalized lead JSON to a configurable CRM webhook (HubSpot/Zoho/etc. later, **no paid dependency now**) |
| Security | All tokens server-side. CORS/origin allowlist adds the Pages preview domain only if needed. Existing rate limit is kept. |

## 12. Analytics event specification

All events go through `trackEvent()`. They fire **only after consent** (events before consent are dropped, not queued). **No name, email, phone or free text is ever sent.** The allow-listed params are `product_suite, page_type, campaign_name, campaign_source, cta_location, form_type, country` (from select only).

| Event | Fires when | Params | Dedupe |
|---|---|---|---|
| `product_view` | Suite page mounted (`/products/:id`, enterprise) | product_suite, page_type=`product` | once per page view |
| `cta_click` | Any primary/secondary CTA (`TicketButton`/`GhostButton` with `track` prop) | cta_location, product_suite?, page_type | per click |
| `demo_booking_started` | Demo step 1 submitted, or Cal embed first interaction | product_suite, campaign_name, cta_location | once per session |
| `demo_booking_completed` | Cal `bookingSuccessfulV2` **only** | product_suite, campaign_name | by booking uid |
| `lead_form_started` | First focus in a lead form | form_type, product_suite? | once per form mount |
| `generate_lead` | Strapi 2xx | form_type, product_suite?, campaign_name?, country? | once per successful submit |
| `lead_form_error` | LeadError / network | form_type, error_type (`network`,`rate_limit`,`validation`,`server`) | per attempt |
| `product_video_started` / `product_video_completed` | Native `<video controls>` `play` (first) / `ended` on product videos (not the decorative hero loop) | product_suite, video_id | once per video per page |
| `brochure_download` | Click on a brochure link (when brochures exist) | product_suite, asset_id | per click |
| `enterprise_interest` | Enterprise CTA click or enterprise form start | cta_location | once per session |

GA4 admin (marketing): mark `generate_lead` and `demo_booking_completed` as key events and register the custom dimensions listed above. Optional P2: Google Consent Mode v2 defaults (`denied`) for clean modelling.

## 13. SEO and localization plan

- **Per new page:** title + description in `productSuites.ts` → `routes.mjs` (single source, which also resolves the duplication noted in ARCHITECTURE §14). Canonical via `pageUrl`. OG card. JSON-LD: `BreadcrumbList` + `SoftwareApplication` (`name: "ZedOps Supply Chain (Zed-SC)"`, `applicationCategory: BusinessApplication`, `isPartOf` → site org app) + `FAQPage`. One `h1`, alt text on every screen.
- **Hreflang/sitemap:** suites in all indexed langs. Campaign pages are excluded. D7 decides which langs are indexed.
- **Internal links:** Home suites → suite pages → module pages and back (breadcrumb). Persona pages → relevant suite.
- **Arabic:** professional translation of all new strings + suite names. Decide whether codes stay Latin ("Zed-SC") — recommended: keep codes Latin and translate descriptors. RTL QA on EPEC arrows (mirror) and workflow steps. `dir="ltr"` only inside UI screenshots/mocks.
- **Regional:** KSA campaign copy (procurement), UAE office details (Dubai South, licence shown). No data-residency or compliance claims beyond what `/privacy` already states.
- **i18n check:** a new `check-i18n` script covers new files (see §9).

## 14. Marketing asset requirements (owner: product/marketing)

| Asset | Spec | Needed for | Status |
|---|---|---|---|
| Real UI screenshots | 3–5 per suite from a **demo tenant with realistic, non-customer data**, 2560px PNG/WebP, light theme, en + ar UI if available | Suite pages, Home §10, campaigns | ❌ only estimation + schedule exist |
| Product walkthrough videos | 60–120 s per suite + 2–3 min enterprise, captions (en/ar), poster frame, MP4 H.264 + WebM | Suite pages, Resources | ❌ |
| Brochures | 4 suite PDFs + enterprise, 2–4 pages, en + ar | `brochure_download` | ❌ |
| One-pagers, sales deck, demo script | Shared messaging from §4 | Sales | `Zedops_Demo_Script.docx` exists outside the repo, needs review |
| Case study template | Challenge / approach / suites used / outcome (only sourced numbers) / quote with written approval | Resources (hidden until real) | ❌ |
| Customer references | Written approval for name, logo, quote | Proof sections | ❌ none approved |
| Implementation & support facts | Onboarding steps, training, support hours/SLA, channels | Trust band | Partly (hours in `contact.ts`) |
| Arabic translation reviewer | Native MEP/construction-literate reviewer | D7 | ❌ |
| Cal.com setup | Event type(s) per suite or one event with metadata, webhook secret | `/demo/` | to verify |

---

## 15. Prioritized backlog

### P0: required for campaign launch
1. Decisions D1–D9.
2. Fix audit defects 1–5 and 7 (prerender of workforce/punch-list, Tasks link, remove Change orders claim, "Ten modules", dead nav data, single demo destination).
3. `productSuites.ts` config + types + module→suite mapping.
4. `ProductSuiteLandingTemplate` + 4 suite pages + Enterprise page + `/products/` hub.
5. Nav, mega menu, mobile nav and footer restructure.
6. `routes.mjs`, sitemap, OG and `llms.txt` updates. `check:seo` green.
7. `trackEvent` + `cta_click`, `product_view`, `lead_form_*`, `generate_lead`.
8. `LeadCaptureForm` + new fields (frontend), behind backend readiness.
9. `/demo/` page with Cal prefill/metadata + `bookingSuccessfulV2` → `demo_booking_completed` + fallback.
10. Homepage restructure (§5), excluding the Screens section until assets exist.
11. Strapi lead schema + notifications (**kb-api owner**).

### P1
12. Campaign template + 5 campaigns (KSA procurement in en + ar).
13. Arabic translation of all new content (reviewed). fr/es/tr drafts per D7.
14. TrustBand + Implementation & Support content.
15. Real screenshots integrated (`ProductScreens`), with `width`/`height` + lazy loading.
16. Strapi CRM: status/owner/activities, dedupe, Cal webhook, CSV/outbound webhook.
17. `/solutions/industries/` page.
18. `check-i18n` script.
19. CSP in `Content-Security-Policy-Report-Only` (self, fonts.googleapis/gstatic, googletagmanager + GA collect, app.cal.com, kb-api.zedops.com, ui-avatars.com) + Permissions-Policy.

### P2
20. Product videos + video events. Brochures + `brochure_download`.
21. Resources: walkthroughs, videos, case studies (unhide when content exists).
22. Dedicated Tasks module page (salvage `tasksResolutionPage.ts`).
23. Consent Mode v2. Enforce CSP.
24. Delete the dead `*Landing.tsx`/`dashboards/*` generation (separate PR, after salvaging copy).
25. Image audit: width/height/lazy sitewide, `react-icons` → `lucide-react`.

---

## 16. QA checklist

- [ ] `npm run typecheck`, `npm run build` green. `check:seo` and `check-i18n` green.
- [ ] Prerender count rises by the expected number (5 suites + hub + demo + industries, × indexed langs). `404.html` present. Campaign pages prerendered but absent from `sitemap.xml`.
- [ ] Each new page: unique title/description, self canonical with trailing slash, OG image renders, hreflang set correct, JSON-LD validates (Rich Results Test), one `h1`.
- [ ] All nav/footer links resolve (crawl `dist/public` with a link checker; no `#`, no 404s) in en and ar.
- [ ] Existing URLs unchanged: all `/platform/module/*`, `/how-we-help/*`, `/who-we-serve/*`, `/blog/*`, `/early-access/`.
- [ ] Layouts at 360 / 768 / 1024 / 1440 px. Mega menu keyboard-navigable (Tab/Esc). Mobile drawer shows CTAs.
- [ ] RTL: Arabic pages mirror correctly, EPEC/workflow arrows flip, numbers and codes stay LTR, form errors are in Arabic.
- [ ] Lead forms: required/optional fields behave as specified, honeypot/fill-time still drop bots, 400/429/network errors shown with the mailto fallback, payload carries attribution + landingPage. Verify the record in Strapi (staging).
- [ ] Demo: prefill works, metadata reaches Cal (check the booking), confirmation appears only after a real booking, the fallback appears when the embed is blocked.
- [ ] GA4 DebugView: no events before consent. Each event fires once with the allow-listed params. **No PII** in any payload.
- [ ] Lighthouse (mobile) on Home, one suite page, one campaign: Perf ≥ 90, A11y ≥ 95, SEO 100. CLS < 0.1. axe: no critical issues. Focus visible. Reduced motion respected.
- [ ] Grep the build for "pricing" changes: none. `HIDE_PRICING` untouched.
- [ ] No sample proof in the production build (`grep -r "sample" dist/public` for proof strings).
- [ ] Deploy preview only. **No push to `main`** without approval.

## 17. Implementation summary and unresolved dependencies

**What this delivers once approved:** a suite layer over the existing module pages (config-driven, no framework change), 6 new product pages, a restructured home and navigation, a real demo flow with verified booking completion, consent-safe conversion tracking, campaign pages, and a CRM-ready lead model. Pricing is untouched.

**Blocking dependencies**
1. Decisions D1–D9 (product/marketing owner).
2. `zedops-kb-api` access or owner for the lead schema, dedupe, notifications and Cal webhook (D9).
3. Cal.com account access: event types, metadata support, webhook secret.
4. Real screenshots/videos from a clean demo tenant (§14).
5. Arabic reviewer, plus fr/es/tr reviewers or the noindex decision (D7).
6. Business confirmation of packaging wording (D4) and of the implementation/support facts.

**Risks**
- Merging to `main` deploys to production immediately.
- Launching new lead fields before Strapi accepts them can 400 every form. Ship the backend first or keep the frontend tolerant (send new fields only when `VITE_LEADS_V2=1`).
- Suite claims must be re-verified if product scope changes (subcontracts, change orders).
