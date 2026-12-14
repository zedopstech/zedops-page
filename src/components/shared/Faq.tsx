import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { t } from "@/i18n";
import { framePad, h2Class, Section } from "@/components/design-system/primitives";

export interface FaqEntryData {
  q: string;
  a: string;
}

/**
 * One collapsible question. The answer is always in the DOM for assistive tech when open, and
 * mirrored into FAQPage JSON-LD by `faqJsonLd`, so crawlers see every answer either way.
 */
export function FaqEntry({ q, a }: FaqEntryData) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div className="border-b border-[#E3E8F0]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-6 py-5 text-start outline-none focus-visible:ring-2 focus-visible:ring-brand-navy/40"
      >
        <span className="text-[17px] font-medium tracking-[-0.01em] text-brand-navy">{t(q)}</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#E3E8F0] text-brand-navy">
          {open ? <Minus size={14} aria-hidden /> : <Plus size={14} aria-hidden />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-5 text-[15.5px] leading-[1.6] text-[#5E6C84]">{t(a)}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/** FAQPage structured data for the same questions the page shows (translated). */
export function faqJsonLd(items: readonly FaqEntryData[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: t(item.q), acceptedAnswer: { "@type": "Answer", text: t(item.a) } })),
  };
}

/** A framed FAQ section: split header, then the questions. */
export function FaqSection({
  id,
  title,
  body,
  items,
}: {
  id: string;
  title: ReactNode;
  body: ReactNode;
  items: readonly FaqEntryData[];
}) {
  return (
    <Section labelledBy={id}>
      <div className={`grid gap-10 py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:py-24 ${framePad}`}>
        <div>
          <h2 id={id} className={`${h2Class} max-w-[16ch] text-brand-navy`}>
            {title}
          </h2>
          <p className="mt-5 max-w-sm text-[16px] leading-[1.6] text-[#5E6C84]">{body}</p>
        </div>
        <div className="border-t border-[#E3E8F0]">
          {items.map((item) => (
            <FaqEntry key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </Section>
  );
}
