import { motion } from "framer-motion";
import { ArrowUpRight, Database, Headphones, History, MapPin, ShieldCheck, Users } from "lucide-react";
import { LocalA } from "@/components/LocalLink";
import { t } from "@/i18n";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { framePad, Section, SplitHeader } from "@/components/design-system/primitives";
import { contact, offices } from "@/data/contact";

/**
 * Trust facts. Every line is already stated on /security, /early-access or /contact; do not add
 * certifications, customer counts or residency guarantees here unless they are true and approved.
 */
const FACTS = [
  { icon: Database, title: "A database per customer", body: "Each organisation runs on its own dedicated database." },
  { icon: ShieldCheck, title: "Role-based access", body: "Permissions apply to menus, records and Zed AI, with two-factor sign-in and session policy." },
  { icon: History, title: "Activity log", body: "Changes are recorded with the user and IP address." },
  { icon: Users, title: "Onboarding with our team", body: "We set up your first project with you, not a help article." },
  { icon: Headphones, title: "Support", body: `${contact.hours}.` },
  { icon: MapPin, title: "Based in the region", body: `Office in ${offices[0]!.name}, United Arab Emirates.` },
] as const;

export default function TrustBand({ id = "trust-title" }: { id?: string }) {
  const isMobile = useIsMobile();
  return (
    <Section labelledBy={id}>
      <div className={`pt-20 pb-12 lg:pt-28 lg:pb-14 ${framePad}`}>
        <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })}>
          <SplitHeader
            id={id}
            title={t("Built to be trusted with project data.")}
            body={t("Security, access control and support that enterprise contractors ask about first.")}
            cta={
              <LocalA href="/security" className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand-navy hover:text-brand-orange">
                {t("Security & compliance")} <ArrowUpRight size={15} aria-hidden />
              </LocalA>
            }
          />
        </motion.div>
      </div>
      <ul className="grid gap-px border-t border-[#E8ECF2] bg-[#E8ECF2] sm:grid-cols-2 lg:grid-cols-3">
        {FACTS.map((fact, index) => (
          <motion.li
            key={fact.title}
            {...scrollMotionProps(isMobile, { y: 14, duration: 0.4, delay: (index % 3) * 0.05 })}
            className="flex gap-4 bg-white p-6 sm:p-8"
          >
            <fact.icon size={19} strokeWidth={1.7} className="mt-0.5 shrink-0 text-brand-orange" aria-hidden />
            <span>
              <span className="block text-[16px] font-medium tracking-[-0.01em] text-brand-navy">{t(fact.title)}</span>
              <span className="mt-1 block text-[14.5px] leading-[1.55] text-[#616D82]">{t(fact.body)}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
