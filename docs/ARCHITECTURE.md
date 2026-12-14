# ZedOps Landing Page (`zedops-page`) — Architecture

The public marketing site for ZedOps, served at **https://zedops.com**. It is a
single-page React app that is **prerendered to static HTML** at build time and
hosted on **Cloudflare Pages**.

> Older project `construction-management-tool/zedops-landing-page` (Next.js 15, last
> commit Jan 2025) is superseded by this repo and is not deployed.

---

## 1. At a glance

| Concern | Choice |
|---|---|
| Framework | React 19.1 + TypeScript 5.9 (strict) |
| Bundler / dev server | Vite 7 (`vite.config.ts`) |
| Router | `wouter` 3 (lightweight, supports `ssrPath`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) + `tw-animate-css` + `@tailwindcss/typography` |
| UI primitives | shadcn/ui on Radix (`src/components/ui/`) |
| Motion | `framer-motion` 12 (reduced-motion aware) |
| Data/server state | `@tanstack/react-query` (provider only; content is static) |
| Content | TS data files (`src/data/`) + Markdown blog (`src/content/blog/*.md`) |
| i18n | Custom dictionary i18n — `en` (root), `ar` (RTL), `fr`, `es`, `tr` |
| Rendering | Client SPA **+ build-time prerender** (`react-dom/static`) → hydrate |
| OG images | `satori` + `@resvg/resvg-js`, one 1200×630 PNG per route |
| Hosting | Cloudflare Pages (direct upload via `wrangler`), project `zedops-page` |
| CI/CD | GitHub Actions: `ci.yml` (PRs), `deploy-pages.yml` (push to `main`) |
| Analytics | Google Analytics 4, **loaded only after cookie consent** |
| Lead capture | POST to Strapi (`zedops-kb-api`) at `https://kb-api.zedops.com` |

---

## 2. System context

```mermaid
flowchart LR
  Visitor((Visitor / Crawler)) -->|HTTPS| CF[Cloudflare Pages<br/>zedops.com, www.zedops.com]
  CF -->|static HTML, JS, media<br/>+ _headers cache rules| Visitor
  Visitor -->|after consent| GA[Google Analytics 4]
  Visitor -->|lead forms POST| Strapi[Strapi CMS<br/>kb-api.zedops.com<br/>api::lead.lead]
  Visitor -->|Book demo embed| Cal[Cal.com inline embed]
  Visitor -->|Log in link| App[ZedOps app<br/>app.zedops.com]
  Visitor -->|fonts| GF[Google Fonts]
  GH[GitHub repo<br/>zedopstech/zedops-page] -->|Actions: build + wrangler deploy| CF
```

- The site has **no backend of its own**. Everything is static. The only dynamic
  calls are lead forms (Strapi), analytics (GA4, opt-in) and the Cal.com embed.
- `*.zedops.com` subdomains (app, docs, kb-api, pdf) are separate services. Only the
  apex and `www` point at Pages.

---

## 3. Repository layout

```
zedops-page/
├─ index.html                 # HTML shell: default meta, OG/Twitter tags, static JSON-LD, fonts
├─ vite.config.ts             # Vite + React + Tailwind + GA meta-tag plugin
├─ tsconfig.json              # strict TS, "@/*" -> src/*
├─ .env.example               # VITE_GA_ID, VITE_LEADS_API_URL (VITE_SITE_URL optional)
├─ .github/workflows/
│  ├─ ci.yml                  # PR: typecheck + build + prerender assertions (no secrets)
│  └─ deploy-pages.yml        # main: build + verify + wrangler pages deploy
├─ public/                    # copied verbatim to dist root (then hashed)
│  ├─ _headers                # Cloudflare cache + security headers
│  ├─ robots.txt, sitemap.xml (generated), llms.txt
│  ├─ og-image.png, logo.png, favicons      # NOT hashed (stable identity)
│  └─ hero/ photos/ platform/ screenshots/ team/ video/ industries/ personas/ …  # hashed media
├─ scripts/                   # Node build pipeline (see §6)
│  ├─ lib/routes.mjs          # SINGLE SOURCE OF TRUTH for routes + SEO copy
│  ├─ check-seo.mjs, generate-sitemap.mjs, prerender.mjs, generate-og.mjs, hash-assets.mjs
│  └─ og/fonts/               # Geist TTFs committed (offline OG rendering)
└─ src/
   ├─ main.tsx                # browser entry: attribution, legacy ?lang redirect, hydrate/render
   ├─ entry-server.tsx        # build-time render(url) via prerenderToNodeStream
   ├─ App.tsx                 # providers, router, analytics gate, cookie banner
   ├─ index.css               # Tailwind v4 theme tokens (brand navy #172B4D, accent #FE5D02)
   ├─ pages/                  # one component per route (lazy-loaded except Home/404)
   ├─ components/
   │  ├─ home/                # Home* sections composed by pages/Home.tsx
   │  ├─ module/              # ModuleLandingTemplate + sections for /platform/module/:id
   │  ├─ howWeHelpHub/        # hub page sections
   │  ├─ dashboards/          # product dashboard mockups (per module) + shared pieces
   │  ├─ design-system/       # Container, Eyebrow, Highlight, TicketButton, GradientCard …
   │  ├─ forms/useLeadForm.tsx# shared lead-form state, honeypot, submit/error UI
   │  ├─ zed/                 # Zed AI mascot + specialists
   │  ├─ ui/                  # shadcn/ui primitives
   │  ├─ Navbar.tsx, MegaMenu.tsx, Footer.tsx, CookieConsent.tsx, LanguageToggle.tsx, LocalLink.tsx
   │  └─ *Landing.tsx         # ⚠ older generation, mostly unreachable (see §12)
   ├─ data/                   # page copy + nav menus + module definitions (pure data)
   ├─ content/blog/           # Markdown posts with frontmatter + loader.ts
   ├─ config/                 # site.ts, siteFocus.ts, seoLangs.{json,ts}, ogImage.mjs
   ├─ hooks/                  # useSEO, use-mobile, usePrefersReducedMotion, scroll/motion hooks
   ├─ i18n/                   # index.ts + ar/fr/es/tr dictionaries
   └─ lib/                    # analytics, consent, leads, blog, markdownToc, utils
```

---

## 4. Runtime architecture (in the browser)

### 4.1 Boot sequence

```mermaid
sequenceDiagram
  participant B as Browser
  participant M as main.tsx
  participant A as App.tsx
  B->>M: load /<lang?>/<route>/index.html (prerendered markup in #root)
  M->>M: captureAttribution() — UTM + referrer → sessionStorage
  M->>M: redirectLegacyLangParam() — ?lang=xx → /xx/...
  M->>M: langFromPath(pathname) → setCurrentLang()
  alt #root has markup AND data-lang matches URL
    M->>A: hydrateRoot(<App/>)
  else dev / 404 shell in another language
    M->>A: createRoot(<App/>).render()
  end
  A->>A: AnalyticsGate: if consent == granted → loadAnalytics()
```

### 4.2 Provider tree (`App.tsx`)

```
QueryClientProvider
└─ TooltipProvider
   └─ AppMotion (framer MotionConfig: reducedMotion + mobile/desktop tween)
      └─ WouterRouter base = BASE_URL + ("" | "/ar" | "/fr" | "/es" | "/tr")  ssrPath
         ├─ ScrollToTop
         ├─ Suspense(RouteFallback) → Switch (routes, §5)
         ├─ AnalyticsGate   (page_view on client navigation)
         └─ CookieConsent   (reopened via window event from Footer)
└─ Toaster
```

- **Language lives in the router base**, so route definitions are language-neutral.
- **Code splitting:** only `Home` and `NotFound` are in the entry chunk; every other
  page is `React.lazy`. Blog-only deps (`react-markdown`, `date-fns`) ride in blog chunks.

### 4.3 Page composition — Home (`/`)

`pages/Home.tsx` → `Navbar` + `<main>` + `Footer`, sections in order:

`HomeHero → HomeLogoStrip → HomeMetrics → HomeChallenges → HomeStages → HomeSolutions →
HomeThreeWays → HomeZedStory → HomeZedAI → HomeFeatureGrid → HomeMobile → HomeIndustries →
HomeTestimonials → HomeCTA`

Metrics/testimonials render only when they have published entries
(`data/customerProof.ts`; sample proof is shown only in `DEV` or `--mode samples`).

### 4.4 Content model

| Source | Feeds |
|---|---|
| `data/platformFeatures.ts`, `data/moduleLandingContent.ts`, `data/platformSectionMocks.ts` | `/solutions`, `/platform/module/:id`, mega menu |
| `data/navDropdownMenus.ts` | Navbar / MegaMenu (general vs MEP variant switched by `config/siteFocus.ts`) |
| `data/*Page.ts` / `*Data.ts` | Module-specific landing copy |
| `data/howWeHelp.ts` | `/how-we-help/*` |
| `data/team.ts`, `data/contact.ts` | About, Contact, Footer, legal |
| `content/blog/*.md` (frontmatter: title, description, date, author, category, image, cover, featured) | `/blog`, `/blog/:slug` via `lib/blog.ts` |

Feature flags (`config/siteFocus.ts`): `SITE_FOCUS_MEP_EXECUTION = true`,
`HIDE_HOME_RESOURCES_SECTION = true`, `HIDE_PRICING = true` (pricing route commented out).

---

## 5. Routes

| Path | Page | Notes |
|---|---|---|
| `/` | `Home` | eager |
| `/solutions` | `SolutionsPage` | platform overview |
| `/platform/module/:moduleId` | `PlatformModulePage` | ids: `core`, `projects`, `planning-execution`, `daily-intelligence`, `estimation`, `supply-chain`, `finance`, `quality-safety-closeout`, `information-management`, `reporting-exports`, `platform-access`, `settings`. `estimation` and `planning-execution` use bespoke landings; the rest use `ModuleLandingTemplate` |
| `/zed-ai` | `ZedAIPage` | |
| `/how-we-help` (+ `/project-stage`, `/company`, `/team`, `/role`) | hub + 4 lenses | |
| `/who-we-serve` (+ `/general-contractors`, `/owners`, `/project-managers`, `/consultants`) | personas | `PersonaTemplate` |
| `/security`, `/about`, `/roadmap`, `/contact`, `/early-access` | | contact / early-access / roadmap host lead forms |
| `/privacy`, `/terms` | legal | `LegalContent` |
| `/blog`, `/blog/:slug` | blog | posts are **English only**; `/ar/blog/x` redirects to `/blog/x` |
| `/sandbox/module` | internal | `noindex`, `Disallow` in robots |
| `*` | `NotFound` | prerendered as `404.html` (real 404 status) |

Every non-blog route exists under each language prefix (`/ar/...`, `/fr/...`, …).
≈172 `index.html` files are produced per build. CI requires ≥ 30 routes and a `404.html`.

**Adding a route:** register it in `App.tsx` **and** in `scripts/lib/routes.mjs`
(title/description must match the page's `useSEO` — enforced by `check:seo`), and add
translations of the title/description in `src/i18n/{ar,fr,es,tr}.ts`.

---

## 6. Build pipeline

```mermaid
flowchart TD
  A[npm run build] --> P[prebuild]
  P --> P1[check:seo<br/>useSEO copy == routes.mjs]
  P1 --> P2[sitemap<br/>public/sitemap.xml + hreflang]
  P2 --> V1[vite build → dist/public<br/>client bundle, hashed /assets]
  V1 --> V2[vite build --ssr src/entry-server.tsx → dist/server]
  V2 --> PR[prerender.mjs<br/>per route × language: render App, bake head tags,<br/>JSON-LD, lang/dir → …/index.html + 404.html]
  PR --> OG[generate-og.mjs<br/>satori → dist/public/og/&lt;slug&gt;.png]
  OG --> H[hash-assets.mjs<br/>name.&lt;sha256&gt;.ext + rewrite refs;<br/>fails if any unhashed ref remains]
  H --> OUT[(dist/public)]
```

| Step | File | Purpose |
|---|---|---|
| SEO drift check | `scripts/check-seo.mjs` | Fails build if a page's `useSEO` title/description ≠ `routes.mjs` |
| Sitemap | `scripts/generate-sitemap.mjs` | One `<url>` per route × indexed language, hreflang + `x-default`; `lastmod` from frontmatter or last git commit |
| Client build | Vite | `dist/public`, GA ID injected as `<meta name="ga-measurement-id">` only |
| SSR build | Vite `--ssr` | `dist/server/entry-server.js` exporting `render(url)` + `seoText` |
| Prerender | `scripts/prerender.mjs` | Real HTML per route so crawlers / social scrapers see correct title, canonical, OG, JSON-LD |
| OG cards | `scripts/generate-og.mjs` | Branded 1200×630 card per route (English; all languages share it); offline fonts |
| Asset hashing | `scripts/hash-assets.mjs` | Content-addresses `public/` media in allowlisted dirs so `immutable` caching is safe |

---

## 7. SEO architecture

- **Source of truth:** `scripts/lib/routes.mjs` (build) mirrored by each page's
  `useSEO({ title, description })` (runtime); `check:seo` keeps them equal.
- **`useSEO` (`src/hooks/useSEO.ts`)** manages title, description, canonical,
  `og:*`, `twitter:*`, robots, hreflang alternates and page JSON-LD
  (`data-seo-jsonld="page"`). Static `Organization` / `WebSite` /
  `SoftwareApplication` JSON-LD in `index.html` is tagged `static` and never removed.
- **Canonical form is trailing-slash** (`pageUrl()` → `https://zedops.com/solutions/`)
  because Pages 308-redirects `/solutions` → `/solutions/`. Assets use `absoluteUrl()`.
- **Origin** comes from `VITE_SITE_URL` (default `https://zedops.com`) so previews never
  advertise production URLs.
- **Languages:** `src/config/seoLangs.json` lists indexed languages (currently all five).
  A non-indexed language is still served but gets `noindex, follow` and is excluded
  from sitemap/hreflang.
- **Crawlers/AI:** `robots.txt` (disallows `/sandbox/`, `/design-preview/`),
  `sitemap.xml`, and `llms.txt` (plain-language site summary for LLM crawlers).

---

## 8. Internationalisation

- Languages: `en` (root, no prefix), `ar` (RTL, `ar_AE`), `fr`, `es`, `tr`
  (`src/i18n/index.ts`, mirrored in `scripts/lib/routes.mjs` `LANGS`).
- **Language is derived from the URL only** — never storage — so the prerender, first
  client render and crawlers agree. Switching language = navigating to another URL
  (`switchPath`).
- `t("English string")` looks up the English text in the language dictionary, falling
  back to English.
- `LocalA` / `Link` (`components/LocalLink.tsx`) localise root-relative hrefs and add the
  trailing slash; external, `mailto:`, `tel:`, `#hash` and file links pass through.
- `<html lang dir>` is set per page; the prerendered `#root` carries `data-lang` so
  `main.tsx` refuses to hydrate mismatched markup (e.g. the English `404.html` under `/ar/`).
- Legacy `?lang=xx` URLs are redirected to `/xx/...`.

---

## 9. Lead capture

```mermaid
sequenceDiagram
  participant V as Visitor
  participant F as Form (Contact / Early access / Roadmap)
  participant L as lib/leads.ts
  participant S as Strapi kb-api (api::lead.lead)
  V->>F: open page (startedAt = now)
  V->>F: submit
  F->>L: submitLead(form, fields, {startedAt, honeypot})
  L->>S: POST payload = fields + attribution (UTM, referrer) + page + website + elapsedMs
  S-->>S: drop bots (honeypot / too-fast), rate-limit per IP, origin allowlist
  S-->>L: 2xx | error
  L-->>F: sent | LeadError (safe message)
  F-->>V: success, or FormError with mailto fallback (hello@zedops.com)
```

- Form types: `contact`, `early_access`, `roadmap`.
- `useLeadForm` centralises status, error, honeypot and submit button.
- Attribution is captured once per tab session in `sessionStorage["zedops.attribution"]`.
- Demo booking uses the Cal.com self-resizing inline embed (`CalInlineEmbed.tsx`).

---

## 10. Privacy, consent and analytics

- Consent stored in `localStorage["zedops.consent.v1"]` (`granted` | `denied`); storage
  failures are never treated as consent.
- The build only writes `<meta name="ga-measurement-id">`. **No Google request is made
  until consent is granted** — `lib/analytics.ts` then injects `gtag.js` with
  `allow_google_signals: false`, `ads_data_redaction: true`.
- `AnalyticsGate` sends a `page_view` for every client-side navigation after the first
  (the first is sent by `gtag('config')`).
- The Footer "Cookie settings" link dispatches `zedops:open-cookie-settings` to reopen
  the banner.
- Build log prints `google analytics: enabled (G-…)` or a **DISABLED** warning.

---

## 11. Hosting, caching and security

**Deployment** (`.github/workflows/deploy-pages.yml`, push to `main` or manual):
`npm ci → npm run build (env: VITE_SITE_URL, VITE_GA_ID, VITE_LEADS_API_URL) → verify
(index.html, 404.html, _headers, ≥30 routes) → wrangler pages deploy dist/public
--project-name=zedops-page --branch=main`.

- Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` (+ `VITE_GA_ID` var/secret).
- `ci.yml` runs on `pull_request` with **no secrets** (safe for forks); `main` requires
  the "Type check and build" check.
- The old VPS/Docker/Caddy deployment is retired.

**Cache policy (`public/_headers`)** — Pages applies *every* matching rule and
comma-joins duplicates, so rules are mutually exclusive and there is no catch-all
`Cache-Control`:

| Path | Cache-Control |
|---|---|
| `/assets/*`, hashed media dirs (`/hero/*`, `/photos/*`, …), `/platform/:file.png` etc. | `public, max-age=31536000, immutable` |
| Root brand/SEO files (`og-image.png`, `logo.png`, favicons) | `public, max-age=604800` |
| Route HTML, `robots.txt`, `sitemap.xml`, `llms.txt` | Pages default `max-age=0, must-revalidate` |

**Security headers (all responses):** `X-Content-Type-Options: nosniff`,
`Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`,
`Strict-Transport-Security: max-age=31536000; includeSubDomains`.

---

## 12. Environment variables

| Variable | Default | Used by |
|---|---|---|
| `VITE_SITE_URL` | `https://zedops.com` | canonical/OG URLs, sitemap, prerender |
| `VITE_GA_ID` | unset (= no analytics) | Vite plugin → meta tag |
| `VITE_LEADS_API_URL` | `https://kb-api.zedops.com` | `lib/leads.ts` |
| `BASE_PATH` | `/` | Vite `base` / router base |
| `PORT` | `5173` | dev / preview server |

---

## 13. Local development

```bash
npm install
npm run dev          # http://localhost:5173 (empty #root → client render)
npm run typecheck    # tsc --noEmit
npm run build        # full pipeline (§6)
npm run serve        # preview dist/public
```

For lead forms locally, run Strapi (`zedops-kb-api`) on `:1337` and set
`VITE_LEADS_API_URL=http://localhost:1337`.

---

## 14. Known issues and roadmap

- **Duplicate SEO copy:** titles/descriptions live in `routes.mjs` *and* each page's
  `useSEO` (guarded by `check:seo`). Plan: pages read from the route table.
- **Dead code:** older `src/components/*Landing.tsx` generation (`CoreLanding`,
  `MaterialManagementLanding`, `TasksResolutionLanding`, … ~600 KB / 43 files) is
  unreachable except `EstimationLanding` and `PlanningScheduleLanding`. Salvage copy,
  then delete as separate work.
- Add `width`/`height` + `loading="lazy"` to remaining images.
- Consolidate `react-icons` into `lucide-react`.
- Decide whether direct pushes to `main` remain allowed.
