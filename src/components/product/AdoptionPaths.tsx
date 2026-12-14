import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { t } from "@/i18n";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { framePad, Section, SplitHeader, TicketButton } from "@/components/design-system/primitives";

const PATHS = [
  { step: "01", title: "Start with one suite", body: "Adopt the suite that solves today's biggest problem, on Zed Core." },
  { step: "02", title: "Add suites as you grow", body: "Switch on more suites for more teams. They share the same projects, people and vendors." },
  { step: "03", title: "Run the complete platform", body: "ZedOps Enterprise: all four suites, Zed Core and Zed AI on one project record." },
] as const;

/**
 * How a customer can adopt ZedOps. Deliberately no prices or plan names: packaging is agreed
 * with sales. `standalone` is the suite-specific line; `requires` states the Zed Core foundation,
 * which every suite needs in the product.
 */
export default function AdoptionPaths({
  id = "adoption-title",
  standalone,
  requires,
  tone = "mist",
  showEnterpriseCta = true,
}: {
  id?: string;
  standalone?: string;
  requires: string;
  tone?: "white" | "mist";
  showEnterpriseCta?: boolean;
}) {
  const isMobile = useIsMobile();
  return (
    <Section tone={tone} labelledBy={id}>
      <div className={`pt-20 pb-12 lg:pt-28 lg:pb-14 ${framePad}`}>
        <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })}>
          <SplitHeader
            id={id}
            title={t("Adopt one suite, or the whole platform.")}
            body={t(standalone ?? "Each suite can be adopted on its own or together with the others. Your projects and records carry over as you add more.")}
            cta={
              showEnterpriseCta ? (
                <TicketButton href="/products/enterprise" track="adoption" suite="enterprise">
                  {t("Explore ZedOps Enterprise")}
                </TicketButton>
              ) : undefined
            }
          />
        </motion.div>
      </div>
      <ol className="grid border-t border-[#E3E8F0] md:grid-cols-3">
        {PATHS.map((path, index) => (
          <motion.li
            key={path.step}
            {...scrollMotionProps(isMobile, { y: 16, duration: 0.45, delay: index * 0.06 })}
            className={`bg-white p-6 sm:p-8 ${index > 0 ? "border-t border-[#E3E8F0] md:border-t-0 md:border-s" : ""}`}
          >
            <span className="font-mono text-[11px] text-[#677388]">{path.step}</span>
            <h3 className="mt-6 text-[19px] font-medium tracking-[-0.02em] text-brand-navy">{t(path.title)}</h3>
            <p className="mt-2 max-w-[36ch] text-[14.5px] leading-[1.55] text-[#616D82]">{t(path.body)}</p>
          </motion.li>
        ))}
      </ol>
      <div className={`flex items-start gap-3 border-t border-[#E3E8F0] py-6 ${framePad}`}>
        <Layers size={18} strokeWidth={1.7} className="mt-0.5 shrink-0 text-brand-orange" aria-hidden />
        <p className="text-[14.5px] leading-[1.55] text-[#3D4F6E]">
          <span className="font-semibold text-brand-navy">{t("Always included:")}</span> {t(requires)}
        </p>
      </div>
    </Section>
  );
}
