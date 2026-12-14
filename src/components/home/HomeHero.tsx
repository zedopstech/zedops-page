import { motion } from "framer-motion";
import { useI18n } from "@/i18n";
import { LayoutGrid } from "lucide-react";
import { LocalA } from "@/components/LocalLink";
import { productHref, productSuites, SUITE_ORDER } from "@/data/productSuites";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import HeroVideoBand from "@/components/HeroVideoBand";
import {
  Eyebrow,
  framePad,
  GhostButton,
  Muted,
  TicketButton,
} from "@/components/design-system/primitives";

/** The EPEC lifecycle as the hero's stat bar: one tile per suite, each linking to its page. */
const lifecycle = SUITE_ORDER.map((id) => ({ id, stage: productSuites[id].stage ?? "", code: productSuites[id].code, name: productSuites[id].name }));

/** Hero: framed blueprint field with a two-tone headline, then the full-bleed reel and a stat bar. */
export default function HeroPreview() {
  const { t } = useI18n();
  const isMobile = useIsMobile();
  // Hero copy is visible in the prerendered HTML (no opacity:0 start state), so the H1 is the LCP
  // element from first paint instead of waiting on a fade-in.
  const fade = (_delay: number, _y = 14) => ({ initial: false as const });

  return (
    <>
      <section id="hero" className="relative overflow-hidden bg-white">
        <div className={`relative mx-auto max-w-[1200px] pt-[132px] pb-12 sm:pt-[144px] lg:border-x lg:border-[#E8ECF2] lg:pb-16 ${framePad}`}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-14">
            <div>
              <motion.div {...fade(0)} className="mb-6">
                <Eyebrow tag={t("MEP & EPC")}>{t("Modular construction management platform")}</Eyebrow>
              </motion.div>
              <motion.h1
              {...fade(0.06, 18)}
              className="text-[40px] font-medium leading-[1] tracking-[-0.045em] text-brand-navy sm:text-[56px] lg:text-[64px]"
            >
              {t("One platform.")} <br />
              <Muted>{t("Every stage of construction execution.")}</Muted>
              </motion.h1>
            </div>

            <motion.div {...fade(0.14)} className="lg:pb-1.5">
              <p className="max-w-md text-[16px] leading-[1.6] text-[#4D5E77] sm:text-[17px]">
                {t("Connect pre-construction, supply chain, site execution and financial control through one integrated platform built for MEP and EPC contractors.")}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <TicketButton href="/demo" track="home_hero">
                  {t("Book a demo")}
                </TicketButton>
                <GhostButton href="/products" icon={LayoutGrid} track="home_hero">
                  {t("Explore products")}
                </GhostButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full-bleed construction reel, with a pause control and reduced-motion opt-out. */}
      <HeroVideoBand />

      <nav className="relative z-10 -mt-20 sm:-mt-24" aria-label={t("Product suites")}>
        <div className="mx-auto max-w-[1200px] px-5 lg:px-0">
          <motion.ol
            {...scrollMotionProps(isMobile, { y: 32, duration: 0.7 })}
            className="grid grid-cols-2 overflow-hidden rounded-xl border border-[#E3E8F0] bg-white shadow-[0_32px_64px_-32px_rgba(14,27,51,0.4)] lg:grid-cols-4"
          >
            {lifecycle.map(({ id, stage, code, name }, i) => (
              <li key={id} className={`border-[#E8ECF2] ${i % 2 === 1 ? "border-s" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-s" : ""}`}>
                <LocalA href={productHref(id)} className="group flex h-full flex-col px-5 py-6 transition-colors hover:bg-[#FAFBFC] sm:px-8 sm:py-8">
                  <span className="font-mono text-[11px] text-[#677388]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-3 text-[30px] font-medium leading-none tracking-[-0.045em] text-brand-navy sm:text-[40px]">{t(stage)}</span>
                  <span className="mt-4 flex flex-wrap items-baseline gap-x-1.5 text-[14px] font-medium leading-snug text-[#3D4F6E] group-hover:text-brand-navy sm:text-[15px]">
                    <span className="text-[12.5px] font-semibold text-[#C2410C]">{code}</span>
                    {t(name)}
                  </span>
                </LocalA>
              </li>
            ))}
          </motion.ol>
        </div>
      </nav>
    </>
  );
}
