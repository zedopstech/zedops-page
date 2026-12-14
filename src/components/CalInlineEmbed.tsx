import { useEffect, useRef } from "react";

const SCRIPT_SRC = "https://app.cal.com/embed/embed.js";

type CalFn = ((...args: unknown[]) => void) & {
  q?: unknown[];
  ns?: Record<string, CalFn>;
  loaded?: boolean;
};

/** Cal.com's official loader: queues calls until embed.js arrives. */
function getCal(): CalFn {
  const w = window as unknown as { Cal?: CalFn };
  if (!w.Cal) {
    const cal: CalFn = (...args: unknown[]) => {
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const script = document.createElement("script");
        script.src = SCRIPT_SRC;
        document.head.appendChild(script);
        cal.loaded = true;
      }
      if (args[0] === "init" && typeof args[1] === "string") {
        const api: CalFn = (...a: unknown[]) => {
          api.q!.push(a);
        };
        api.q = [];
        cal.ns![args[1]] = cal.ns![args[1]] || api;
        cal.ns![args[1]]!.q!.push(args);
        cal.q!.push(["initNamespace", args[1]]);
        return;
      }
      cal.q!.push(args);
    };
    w.Cal = cal;
  }
  return w.Cal;
}

export interface CalBooking {
  /** Cal.com booking uid when the event carries one; used to count a booking exactly once. */
  uid: string;
}

/** Pull a booking uid out of a Cal.com event payload without trusting its shape. */
function bookingUid(detail: unknown): string | undefined {
  if (!detail || typeof detail !== "object") return undefined;
  const data = (detail as { data?: unknown }).data;
  if (!data || typeof data !== "object") return undefined;
  const d = data as { uid?: unknown; booking?: { uid?: unknown } };
  const uid = typeof d.uid === "string" ? d.uid : typeof d.booking?.uid === "string" ? d.booking.uid : undefined;
  return uid;
}

/**
 * Inline booking calendar. Cal.com resizes it to fit its content, so it never scrolls inside the page.
 *
 * - `prefill` fills the booker's name and email so a visitor who already gave them is not asked twice.
 * - `metadata` is attached to the booking as `metadata[key]` (suite, campaign, UTM, lead id) so sales
 *   sees where the booking came from. Only non-personal values belong here.
 * - `onBooked` fires only on Cal.com's booking-success event, never on a click, so "booked" in our
 *   UI and analytics always means a confirmed booking.
 * - `onUnavailable` fires if the calendar has not reported ready within `timeoutMs`, so the page
 *   can show the fallback (new-tab link, email).
 */
export default function CalInlineEmbed({
  calLink,
  prefill,
  metadata,
  onBooked,
  onUnavailable,
  timeoutMs = 12000,
}: {
  calLink: string;
  prefill?: { name?: string; email?: string };
  metadata?: Record<string, string | undefined>;
  onBooked?: (booking: CalBooking) => void;
  onUnavailable?: () => void;
  timeoutMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Latest callbacks without re-initialising the embed when a parent re-renders.
  const handlers = useRef({ onBooked, onUnavailable });
  handlers.current = { onBooked, onUnavailable };
  const configKey = JSON.stringify({ prefill, metadata });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const namespace = "demo";
    const cal = getCal();
    const { prefill: p, metadata: m } = JSON.parse(configKey) as { prefill?: { name?: string; email?: string }; metadata?: Record<string, string | undefined> };
    const config: Record<string, string> = { layout: "month_view", theme: "light" };
    if (p?.name) config.name = p.name;
    if (p?.email) config.email = p.email;
    for (const [key, value] of Object.entries(m ?? {})) {
      if (value) config[`metadata[${key}]`] = value;
    }

    let ready = false;
    const timer = window.setTimeout(() => {
      if (!ready) handlers.current.onUnavailable?.();
    }, timeoutMs);

    cal("init", namespace, { origin: "https://app.cal.com" });
    const api = cal.ns![namespace]!;
    api("inline", { elementOrSelector: el, calLink, config });
    api("ui", { theme: "light", layout: "month_view", hideEventTypeDetails: false });
    const onReady = () => {
      ready = true;
    };
    const onFailed = () => handlers.current.onUnavailable?.();
    const booked = (event: unknown) => {
      const detail = (event as { detail?: unknown })?.detail;
      handlers.current.onBooked?.({ uid: bookingUid(detail) ?? `booking-${Date.now()}` });
    };
    // V2 is the current event; the original is kept for embeds that still emit it. Both can report
    // the same booking, so the caller must treat the first one as the booking and ignore the rest.
    const listeners = [
      { action: "linkReady", callback: onReady },
      { action: "linkFailed", callback: onFailed },
      { action: "bookingSuccessfulV2", callback: booked },
      { action: "bookingSuccessful", callback: booked },
    ];
    for (const listener of listeners) api("on", listener);

    return () => {
      window.clearTimeout(timer);
      for (const listener of listeners) api("off", listener);
      el.innerHTML = "";
    };
  }, [calLink, configKey, timeoutMs]);

  return <div ref={ref} className="min-h-[560px] w-full" />;
}
