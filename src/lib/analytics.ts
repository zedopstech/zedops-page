/**
 * Loads Google Analytics 4 at runtime, only once consent has been recorded as
 * "granted".
 *
 * The measurement ID is not compiled into the JavaScript. It is written into
 * the built HTML as a <meta name="ga-measurement-id"> tag by the Vite plugin, so
 * it stays out of source control, local builds can opt out by leaving
 * VITE_GA_ID unset, and `npm run prerender` propagates it to every static route
 * for free. The gtag.js request itself is made from here, so nothing is fetched
 * from Google until a visitor opts in.
 *
 * Privacy-reducing defaults, which also match what the privacy policy claims:
 *   - allow_google_signals: false  - no Google Signals / ads-personalisation
 *   - ads_data_redaction: true     - redact ad identifiers from payloads
 * GA4 anonymises IP addresses by default, so send_page_view is left on.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const ID_TAG = 'meta[name="ga-measurement-id"]';
const SCRIPT_ID = "zedops-ga-loader";

let loaded = false;

/** The measurement ID from the document, or null when analytics is disabled. */
export function analyticsId(): string | null {
  if (typeof document === "undefined") return null;
  const content = document.querySelector(ID_TAG)?.getAttribute("content");
  return content && /^G-[A-Z0-9]+$/i.test(content) ? content : null;
}

export function isAnalyticsLoaded(): boolean {
  return loaded;
}

/**
 * Inject gtag.js and configure it. Safe to call repeatedly - only the first
 * call does anything, so a re-render or a second consent event cannot double-load
 * the tag or double-count the page view.
 */
export function loadAnalytics(): boolean {
  if (loaded || typeof document === "undefined") return loaded;

  const id = analyticsId();
  if (!id) return false;

  // Preconnect only at the point of consent, not on every page load. The DNS
  // lookup and TLS handshake are wasted on a visitor who declines.
  const preconnect = document.createElement("link");
  preconnect.rel = "preconnect";
  preconnect.href = "https://www.googletagmanager.com";
  document.head.appendChild(preconnect);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args);
  };

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  window.gtag("js", new Date());
  window.gtag("config", id, {
    allow_google_signals: false,
    ads_data_redaction: true,
  });

  loaded = true;
  return true;
}

/**
 * Report a route change.
 *
 * The app is a single-page app, so gtag's automatic page_view only fires for the
 * first document. Every client-side navigation after that has to be reported by
 * hand or GA shows one page view no matter how many pages were actually read.
 */
export function trackPageView(path: string): void {
  if (!loaded || !window.gtag) return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

/**
 * Conversion events. See docs/ANALYTICS-EVENTS.md for the full specification.
 *
 * Only allow-listed parameters are ever sent, and only after consent: an event fired
 * before the visitor opts in is dropped, not queued. Names, emails, phone numbers and
 * free text must never reach GA4, so anything outside PARAM_KEYS is discarded here
 * rather than trusting every call site.
 */
export type AnalyticsEvent =
  | "product_view"
  | "cta_click"
  | "demo_booking_started"
  | "demo_booking_completed"
  | "lead_form_started"
  | "generate_lead"
  | "lead_form_error"
  | "product_video_started"
  | "product_video_completed"
  | "brochure_download"
  | "enterprise_interest";

const PARAM_KEYS = [
  "product_suite",
  "page_type",
  "campaign_name",
  "campaign_source",
  "cta_location",
  "cta_target",
  "form_type",
  "country",
  "error_type",
  "video_id",
  "asset_id",
] as const;

export type AnalyticsParams = Partial<Record<(typeof PARAM_KEYS)[number], string>>;

/** Keep allow-listed keys with short string values; everything else is dropped. */
export function sanitizeParams(params: AnalyticsParams = {}): AnalyticsParams {
  const out: AnalyticsParams = {};
  for (const key of PARAM_KEYS) {
    const value = params[key];
    if (typeof value === "string" && value && !value.includes("@")) out[key] = value.slice(0, 100);
  }
  return out;
}

/** Send a conversion event. A no-op until analytics has loaded with consent. */
export function trackEvent(name: AnalyticsEvent, params?: AnalyticsParams): boolean {
  if (!loaded || typeof window === "undefined" || !window.gtag) return false;
  window.gtag("event", name, sanitizeParams(params));
  return true;
}

const ONCE_KEY = "zedops.events.v1";

/**
 * Send an event at most once per tab session for `key` (e.g. a booking uid), so a
 * re-render, a second callback or a reload cannot double-count a conversion.
 * The key is only recorded when the event was actually sent.
 */
export function trackEventOnce(key: string, name: AnalyticsEvent, params?: AnalyticsParams): boolean {
  let seen: string[] = [];
  try {
    seen = JSON.parse(sessionStorage.getItem(ONCE_KEY) ?? "[]") as string[];
  } catch {
    /* storage blocked: fall back to sending, which may double-count on reload only */
  }
  const id = `${name}:${key}`;
  if (seen.includes(id)) return false;
  const sent = trackEvent(name, params);
  if (sent) {
    try {
      sessionStorage.setItem(ONCE_KEY, JSON.stringify([...seen, id].slice(-200)));
    } catch {
      /* ignore */
    }
  }
  return sent;
}

/**
 * Report a CTA click. `location` names where the button sits (e.g. "home_hero"), `href`
 * is its destination. Enterprise CTAs also count as `enterprise_interest`.
 */
export function trackCta(location: string, href: string, suite?: string): void {
  const params: AnalyticsParams = { cta_location: location, cta_target: href.split("#")[0], product_suite: suite };
  trackEvent("cta_click", params);
  if (suite === "enterprise" || /[?&]suite=enterprise\b/.test(href)) {
    trackEventOnce("enterprise", "enterprise_interest", { cta_location: location });
  }
}
