import { motion } from "framer-motion";
import { useI18n } from "@/i18n";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { framePad, Section, SplitHeader } from "@/components/design-system/primitives";

const pains = [
  { title: "Reactive decisions", body: "Problems surface after they have already cost time." },
  { title: "Inaccurate estimation", body: "Quantities and rates drift away from the drawings." },
  { title: "Unrealistic planning", body: "Programmes that ignore crews, access and materials." },
  { title: "Procurement delays", body: "Materials arrive late, or not where the work is." },
  { title: "Quality & safety issues", body: "Findings get logged, then lost between teams." },
  { title: "Poor visibility", body: "No single view of progress across the job." },
  { title: "Budget overruns", body: "Costs found at month-end instead of as they happen." },
  { title: "Productivity loss", body: "Crews waiting on information, access or approvals." },
];


const pad = (n: number) => String(n).padStart(2, "0");

/** The problem, stated plainly in a framed grid. */
export default function ChallengesPreview() {
  const { t } = useI18n();
  const isMobile = useIsMobile();
  return (
    <>
      <Section labelledBy="dp-challenges">
        <div className={`pt-20 pb-14 lg:pt-28 lg:pb-16 ${framePad}`}>
          <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.45 })}>
            <SplitHeader
              id="dp-challenges"
              title={t("What slows MEP and EPC projects down?")}
              body={t("Disconnected plans, field updates, procurement, quality, and costs make progress harder to see and harder to control.")}
            />
          </motion.div>
        </div>
        <ul className="m-carousel grid grid-cols-2 border-t border-[#E8ECF2] lg:grid-cols-4">
          {pains.map((p, i) => (
            <motion.li
              key={p.title}
              {...scrollMotionProps(isMobile, { y: 14, duration: 0.4, delay: (i % 4) * 0.05 })}
              className={`border-[#E8ECF2] px-4 py-5 sm:px-8 sm:py-9 ${i >= 2 ? "border-t" : ""} ${i >= 4 ? "lg:border-t" : "lg:border-t-0"} ${i % 2 === 1 ? "border-s" : ""} ${i % 4 !== 0 ? "lg:border-s" : "lg:border-s-0"}`}
            >
              <span className="font-mono text-[12px] text-[#677388]">{pad(i + 1)}</span>
              <h3 className="mt-4 text-[15px] font-medium tracking-[-0.02em] text-brand-navy sm:mt-6 sm:text-[17px]">{t(p.title)}</h3>
            </motion.li>
          ))}
        </ul>
      </Section>
    </>
  );
}
