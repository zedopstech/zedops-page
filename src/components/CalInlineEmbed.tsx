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

/** Inline booking calendar. Cal.com resizes it to fit its content, so it never scrolls inside the page. */
export default function CalInlineEmbed({ calLink }: { calLink: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const namespace = "demo";
    const cal = getCal();
    cal("init", namespace, { origin: "https://app.cal.com" });
    cal.ns![namespace]!("inline", {
      elementOrSelector: el,
      calLink,
      config: { layout: "month_view", theme: "light" },
    });
    cal.ns![namespace]!("ui", { theme: "light", layout: "month_view", hideEventTypeDetails: false });
    return () => {
      el.innerHTML = "";
    };
  }, [calLink]);

  return <div ref={ref} className="min-h-[560px] w-full" />;
}
