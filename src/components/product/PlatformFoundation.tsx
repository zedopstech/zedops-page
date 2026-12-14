import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LocalA } from "@/components/LocalLink";
import { t } from "@/i18n";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { framePad, Muted, Section, SplitHeader } from "@/components/design-system/primitives";
import { platformFoundation, productSuites } from "@/data/productSuites";

/** Zed Core, Zed AI and ZedOps Enterprise as three link cards: what sits under and around the suites. */
export default function PlatformFoundation({ id = "foundation-title", tone = "mist" }: { id?: string; tone?: "white" | "mist" }) {
  const isMobile = useIsMobile();
  const enterprise = productSuites.enterprise;
  const cards = [
    ...platformFoundation.map((f) => ({ key: f.id, icon: f.icon, name: f.name, body: f.body, href: f.href })),
    { key: "enterprise", icon: enterprise.icon, name: enterprise.name, body: enterprise.focus, href: "/products/enterprise" },
  ];
  return (
    <Section tone={tone} labelledBy={id}>
      <div className={`pt-20 pb-12 lg:pt-28 lg:pb-14 ${framePad}`}>
        <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })}>
          <SplitHeader
            id={id}
            title={
              <>
                {t("The shared foundation.")} <Muted>{t("Under every suite.")}</Muted>
              </>
            }
            body={t("Zed Core and Zed AI come with every suite. ZedOps Enterprise brings all four suites together.")}
          />
        </motion.div>
      </div>
      <ul className="grid gap-px border-t border-[#E3E8F0] bg-[#E3E8F0] md:grid-cols-3">
        {cards.map((item) => (
          <li key={item.key} className="bg-white">
            <LocalA href={item.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-[#FAFBFC] sm:p-8">
              <item.icon size={20} strokeWidth={1.7} className="text-[#5E6C84] group-hover:text-brand-orange" aria-hidden />
              <h3 className="mt-6 text-[20px] font-medium tracking-[-0.02em] text-brand-navy">{t(item.name)}</h3>
              <p className="mt-2 text-[14.5px] leading-[1.55] text-[#616D82]">{t(item.body)}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[13.5px] font-semibold text-brand-navy group-hover:text-brand-orange">
                {t("Explore")} <ArrowUpRight size={14} aria-hidden />
              </span>
            </LocalA>
          </li>
        ))}
      </ul>
    </Section>
  );
}
