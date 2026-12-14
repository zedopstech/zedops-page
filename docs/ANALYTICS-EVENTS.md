# ZedOps website: analytics event specification

For the marketing team. These are the GA4 conversion events the website sends. They are implemented in
`src/lib/analytics.ts` (`trackEvent`, `trackEventOnce`, `trackCta`).

## Ground rules

- **Consent first.** GA4 loads only after a visitor accepts analytics cookies. Events fired before
  that are **dropped, not queued**, so numbers undercount by design for visitors who decline.
- **No personal data.** Names, emails, phone numbers, company names and free text are never sent.
  Only the parameters listed below are allowed. `sanitizeParams` drops everything else, plus any
  value containing `@`.
- **No double counting.** Conversions are guarded (see the Dedupe column). Page views are sent once
  per route change by `AnalyticsGate` in `src/App.tsx`.

## Events

| Event | Fires when | Parameters | Dedupe |
|---|---|---|---|
| `product_view` | A product page (`/products/<suite>/`) or campaign page (`/lp/<slug>/`) is opened | `product_suite`, `page_type` (`product` \| `campaign`), `campaign_name` (campaign pages) | Once per page view |
| `cta_click` | A tracked CTA is clicked (buttons with a `track` prop: hero, closing band, navbar, suite cards, etc.) | `cta_location`, `cta_target` (path, no query/hash), `product_suite` (when the CTA belongs to one) | Per click |
| `enterprise_interest` | A CTA to Enterprise is clicked, or a demo is requested with `suite=enterprise` | `cta_location` | Once per session |
| `lead_form_started` | First focus inside a lead form | `form_type`, `product_suite`, `campaign_name` | Once per form mount |
| `generate_lead` | Strapi confirmed the lead was saved (HTTP 2xx) | `form_type`, `product_suite`, `campaign_name`, `country` (from the country select only) | Once per successful submit |
| `lead_form_error` | Submission failed, or the demo calendar did not load | `form_type`, `error_type` (`network`, `rate_limit`, `validation`, `server`, `calendar_unavailable`), `product_suite`, `campaign_name` | Per failure |
| `demo_booking_started` | The demo form was saved and the calendar step opened | `product_suite`, `campaign_name`, `cta_location` | Once per session |
| `demo_booking_completed` | **Only** when Cal.com reports a successful booking (`bookingSuccessfulV2`) | `product_suite`, `campaign_name` | Once per booking uid (and once per page) |
| `product_video_started` / `product_video_completed` | Reserved: product videos with controls (no routed product video exists yet) | `product_suite`, `video_id` | Once per video per page |
| `brochure_download` | Reserved: brochure links (no brochures exist yet) | `product_suite`, `asset_id` | Per click |

### Parameter values

- `form_type`: `contact`, `early_access`, `roadmap`, `demo`, `campaign`, `enterprise`
- `product_suite`: `pre-construction`, `supply-chain`, `site-execution`, `financial-control`, `enterprise`.
  It can be a comma-separated list when a visitor picks several suites on the demo form.
- `page_type`: `product`, `campaign`
- `cta_location`: for example `home_hero`, `home_suites`, `home_closing`, `navbar`, `mobile_nav`,
  `product_hero`, `product_closing`, `products_hero`, `adoption`, `campaign_header`, `campaign_closing`
- `campaign_name`: the campaign slug (e.g. `procurement-saudi-arabia`), or `?campaign=` from the URL

## GA4 admin setup (one-off, marketing)

1. Mark `generate_lead` and `demo_booking_completed` as **key events** (conversions).
2. Register these as **event-scoped custom dimensions**: `product_suite`, `page_type`, `campaign_name`,
   `cta_location`, `cta_target`, `form_type`, `error_type`.
3. UTM parameters are captured by GA4 itself. The site also stores first-touch UTM, referrer, landing
   page and `gclid` in session storage and sends them with the lead to Strapi (not to GA4).

## Verifying

1. Accept analytics cookies on the site.
2. In GA4 → Admin → DebugView, or with the GA Debugger extension, check that:
   - every event above appears once with the listed parameters;
   - no event appears before you accept cookies;
   - no parameter contains a name, email or phone number.
3. For `demo_booking_completed`, make a real booking on the Cal.com test event and confirm it appears
   once. Reloading the confirmation must not send it again.
