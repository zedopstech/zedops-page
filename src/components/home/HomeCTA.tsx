import { motion } from "framer-motion";
import { useI18n } from "@/i18n";
import { CalendarDays, Tag } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { HIDE_PRICING } from "@/config/siteFocus";
import { framePad, GhostButton, Muted, Section, TicketButton } from "@/components/design-system/primitives";

/** Closing CTA: framed navy band, two-tone headline left, actions right. */
export default function CTAPreview() {
  const { t } = useI18n();
  const isMobile = useIsMobile();
  return (
    <Section tone="navy" frameClassName="overflow-hidden" labelledBy="dp-cta">
      <motion.div
        {...scrollMotionProps(isMobile, { y: 20, duration: 0.5 })}
        className={`relative grid gap-10 py-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:py-28 ${framePad}`}
      >
        <h2 id="dp-cta" className="text-[36px] font-medium leading-[1.02] tracking-[-0.045em] text-white sm:text-[48px] lg:text-[60px]">
          {t("Estimate, procure, execute, control.")}
          <br className="hidden sm:block" /> <Muted dark>{t("On one platform.")}</Muted>
        </h2>
        <div className="lg:pb-2">
          <p className="max-w-sm text-[16px] leading-[1.6] text-white/60">
            {t("Book a demo and we will walk you through the suites that matter to your projects.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TicketButton href="/demo" variant="white" track="home_closing">
              {t("Book a demo")}
            </TicketButton>
            {HIDE_PRICING ? (
              <GhostButton href="/contact?topic=sales" icon={CalendarDays} tone="dark" track="home_closing">
                {t("Contact sales")}
              </GhostButton>
            ) : (
              <GhostButton href="/pricing" icon={Tag} tone="dark">
                {t("View pricing")}
              </GhostButton>
            )}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
