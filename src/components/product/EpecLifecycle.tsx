import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LocalA } from "@/components/LocalLink";
import { t } from "@/i18n";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { framePad, Highlight, Section, SplitHeader } from "@/components/design-system/primitives";
import { productHref, productSuites } from "@/data/productSuites";

const FLOW = ["pre-construction", "supply-chain", "site-execution"] as const;

/**
 * The EPEC lifecycle: Estimate → Procure → Execute in sequence, with Control drawn as a band
 * under all three, because financial control starts at the estimate and runs to closeout
 * rather than following execution.
 */
export default function EpecLifecycle({ id = "epec-title", tone = "white" }: { id?: string; tone?: "white" | "mist" }) {
  const isMobile = useIsMobile();
  const control = productSuites["financial-control"];
  return (
    <Section tone={tone} labelledBy={id}>
      <div className={`pt-20 pb-12 lg:pt-28 lg:pb-14 ${framePad}`}>
        <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })}>
          <SplitHeader
            id={id}
            title={
              <>
                {t("Estimate. Procure. Execute.")} <Highlight>{t("Control throughout.")}</Highlight>
              </>
            }
            body={t("Four suites follow the construction lifecycle. Each one works on its own and hands its work to the next on the same project record.")}
          />
        </motion.div>
      </div>

      <ol className="grid border-t border-[#E8ECF2] lg:grid-cols-3">
        {FLOW.map((sid, index) => {
          const suite = productSuites[sid];
          const Icon = suite.icon;
          return (
            <motion.li
              key={sid}
              {...scrollMotionProps(isMobile, { y: 16, duration: 0.45, delay: index * 0.06 })}
              className={`relative ${index > 0 ? "border-t border-[#E8ECF2] lg:border-t-0 lg:border-s" : ""}`}
            >
              <LocalA href={productHref(sid)} className="group flex h-full flex-col p-6 transition-colors hover:bg-[#FAFBFC] sm:p-8">
                <span className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#677388]">
                    {String(index + 1).padStart(2, "0")} · {t(suite.stage ?? "")}
                  </span>
                  <Icon size={20} strokeWidth={1.7} className="text-[#5E6C84] group-hover:text-brand-orange" aria-hidden />
                </span>
                <span className="mt-8 text-[13px] font-semibold text-[#C2410C]">{suite.code}</span>
                <span className="mt-1 text-[22px] font-medium tracking-[-0.03em] text-brand-navy">{t(suite.name)}</span>
                <span className="mt-2 max-w-[32ch] text-[14.5px] leading-[1.55] text-[#616D82]">{t(suite.focus)}</span>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand-navy group-hover:text-brand-orange">
                  {t("Explore")} {suite.code}
                  <ArrowUpRight size={14} aria-hidden />
                </span>
              </LocalA>
              {index < FLOW.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute top-1/2 -end-3 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[#E3E8F0] bg-white text-[#5E6C84] lg:flex"
                >
                  <ArrowRight size={13} className="rtl:rotate-180" />
                </span>
              ) : null}
            </motion.li>
          );
        })}
      </ol>

      <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.45, delay: 0.18 })} className="border-t border-[#E8ECF2] bg-brand-navy">
        <LocalA href={productHref("financial-control")} className={`group flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between ${framePad}`}>
          <span className="flex items-start gap-4">
            <control.icon size={22} strokeWidth={1.7} className="mt-0.5 shrink-0 text-[#FFB37F]" aria-hidden />
            <span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-white/60">
                04 · {t("Control")} · {t("across the lifecycle")}
              </span>
              <span className="mt-1 block text-[18px] font-medium tracking-[-0.02em] text-white">
                {control.code} {t(control.name)}
              </span>
              <span className="mt-1 block max-w-[70ch] text-[14.5px] leading-[1.55] text-white/70">
                {t("Budget from the estimate, committed cost from purchase orders, payment requests and invoices from the field: cost control runs from the first estimate to closeout.")}
              </span>
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-white group-hover:text-[#FFB37F]">
            {t("Explore")} {control.code}
            <ArrowUpRight size={14} aria-hidden />
          </span>
        </LocalA>
      </motion.div>
    </Section>
  );
}
