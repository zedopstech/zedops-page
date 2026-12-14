import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { LocalA } from "@/components/LocalLink";
import { t } from "@/i18n";
import { trackCta } from "@/lib/analytics";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { framePad, Section, SplitHeader } from "@/components/design-system/primitives";
import { productHref, productSuites, SUITE_ORDER } from "@/data/productSuites";

/** The four suites as cards: code, name, focus and the module groups each one contains. */
export default function SuiteGrid({
  id = "suites-title",
  title,
  body,
  tone = "white",
  track = "suite_grid",
}: {
  id?: string;
  title: ReactNode;
  body: ReactNode;
  tone?: "white" | "mist";
  track?: string;
}) {
  const isMobile = useIsMobile();
  return (
    <Section tone={tone} labelledBy={id}>
      <div className={`pt-20 pb-12 lg:pt-28 lg:pb-14 ${framePad}`}>
        <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })}>
          <SplitHeader id={id} title={title} body={body} />
        </motion.div>
      </div>
      <ul className="grid gap-px border-t border-[#E8ECF2] bg-[#E8ECF2] md:grid-cols-2">
        {SUITE_ORDER.map((sid, index) => {
          const suite = productSuites[sid];
          const Icon = suite.icon;
          return (
            <motion.li key={sid} {...scrollMotionProps(isMobile, { y: 16, duration: 0.45, delay: (index % 2) * 0.06 })} className="bg-white">
              <LocalA
                href={productHref(sid)}
                onClick={() => trackCta(track, productHref(sid), sid)}
                className="group flex h-full flex-col p-6 transition-colors hover:bg-[#FAFBFC] sm:p-8 lg:p-10"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E3E8F0] text-[#5E6C84] group-hover:border-[#FFCFB0] group-hover:text-brand-orange">
                    <Icon size={19} strokeWidth={1.7} aria-hidden />
                  </span>
                  <span className="text-[13px] font-semibold text-[#C2410C]">{suite.code}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#677388]">{t(suite.stage ?? "")}</span>
                </span>
                <h3 className="mt-6 text-[24px] font-medium tracking-[-0.03em] text-brand-navy">{t(suite.name)}</h3>
                <p className="mt-2 max-w-[44ch] text-[15px] leading-[1.55] text-[#616D82]">{t(suite.focus)}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {suite.modules.map((module) => (
                    <li key={module.name} className="rounded-md border border-[#E3E8F0] bg-[#F7F8FA] px-2.5 py-1 text-[12.5px] font-medium text-[#3D4F6E]">
                      {t(module.name)}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[14px] font-semibold text-brand-navy group-hover:text-brand-orange">
                  {t("Explore")} {suite.code}
                  <ArrowUpRight size={15} aria-hidden />
                </span>
              </LocalA>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
