import { motion } from "framer-motion";
import { useI18n } from "@/i18n";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { framePad, Highlight, Section, SplitHeader } from "@/components/design-system/primitives";
import ProofSampleBadge from "@/components/home/ProofSampleBadge";
import { proofMetrics, type ProofMetric } from "@/data/customerProof";

function UsageStat({ metric, index }: { metric: ProofMetric; index: number }) {
  const { t } = useI18n();
  return (
    <li className={`flex flex-col px-5 py-8 sm:px-8 sm:py-10 ${index > 0 ? "border-t border-[#E8ECF2] sm:border-t-0 sm:border-s" : ""}`}>
      <p className="text-[48px] font-medium leading-none tracking-[-0.05em] text-brand-navy sm:text-[60px]">{metric.value}</p>
      <p className="mt-4 text-[15px] font-medium leading-snug text-brand-navy">{t(metric.label)}</p>
      <p className="mt-1.5 text-[13px] leading-[1.5] text-[#616D82]">{t(metric.detail)}</p>
      {metric.asOf ? <p className="mt-4 text-[12px] text-[#677388]">{t("As of")} {metric.asOf}</p> : null}
    </li>
  );
}

function OutcomeCard({ metric }: { metric: ProofMetric }) {
  const { t } = useI18n();
  return (
    <li className="flex flex-col bg-[#F7F8FA] p-6 sm:p-8">
      <p className="text-[40px] font-medium leading-none tracking-[-0.045em] sm:text-[44px]">
        <Highlight>{metric.value}</Highlight>
      </p>
      <p className="mt-4 text-[15px] font-medium leading-snug text-brand-navy">{t(metric.label)}</p>
      <p className="mt-1.5 text-[13px] leading-[1.5] text-[#616D82]">{t(metric.detail)}</p>
      {metric.source ? <p className="mt-3 text-[12px] text-[#677388]">{t(metric.source)}</p> : null}
    </li>
  );
}

/** Platform usage and customer outcomes. Not rendered until there is at least one published metric. */
export default function HomeMetrics() {
  const { t } = useI18n();
  const isMobile = useIsMobile();
  const usage = proofMetrics.filter((metric) => metric.kind === "usage");
  const outcomes = proofMetrics.filter((metric) => metric.kind === "outcome");
  if (proofMetrics.length === 0) return null;
  // One label for the section while any number is still a placeholder, not a badge on every number.
  const hasSamples = proofMetrics.some((metric) => metric.sample);

  return (
    <Section id="results" labelledBy="dp-results">
      <div className={`py-20 lg:py-28 ${framePad}`}>
        <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })}>
          <SplitHeader
            id="dp-results"
            title={<>{t("Results from MEP and EPC teams ")}<Highlight>{t("in the Gulf.")}</Highlight></>}
            body={t("Contractors across the UAE and Saudi Arabia run site work, quality and closeout on ZedOps. These are the numbers from their projects.")}
            cta={hasSamples ? <ProofSampleBadge label="Sample data" /> : undefined}
          />
        </motion.div>

        {usage.length > 0 ? (
          <motion.ul
            {...scrollMotionProps(isMobile, { y: 24, duration: 0.6 })}
            aria-label={t("Platform usage")}
            className={`mt-14 grid overflow-hidden rounded-xl border border-[#E3E8F0] bg-white lg:mt-16 ${usage.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
          >
            {usage.map((metric, index) => (
              <UsageStat key={metric.id} metric={metric} index={index} />
            ))}
          </motion.ul>
        ) : null}

        {outcomes.length > 0 ? (
          <motion.ul
            {...scrollMotionProps(isMobile, { y: 24, duration: 0.6, delay: 0.1 })}
            aria-label={t("Customer outcomes")}
            className="mt-4 grid gap-px overflow-hidden rounded-xl border border-[#E3E8F0] bg-[#E3E8F0] sm:grid-cols-3"
          >
            {outcomes.map((metric) => (
              <OutcomeCard key={metric.id} metric={metric} />
            ))}
          </motion.ul>
        ) : null}
      </div>
    </Section>
  );
}
