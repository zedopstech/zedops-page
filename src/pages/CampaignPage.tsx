import { useEffect, useState } from "react";
import type { RouteComponentProps } from "wouter";
import { motion } from "framer-motion";
import { Check, CircleAlert } from "lucide-react";
import { LocalA } from "@/components/LocalLink";
import { useSEO } from "@/hooks/useSEO";
import { useI18n } from "@/i18n";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { COOKIE_SETTINGS_EVENT } from "@/lib/consent";
import { trackEvent } from "@/lib/analytics";
import NotFound from "@/pages/not-found";
import ZedOpsMark from "@/components/ZedOpsMark";
import LanguageToggle from "@/components/LanguageToggle";
import LeadCaptureForm from "@/components/forms/LeadCaptureForm";
import ProductScreens from "@/components/product/ProductScreens";
import TrustBand from "@/components/product/TrustBand";
import { ModuleCapabilities, ModuleClosingCta } from "@/components/module/ModuleSections";
import { framePad, Eyebrow, Muted, Section, SplitHeader, TicketButton } from "@/components/design-system/primitives";
import { getCampaign, type Campaign } from "@/data/campaigns";
import { productSuites } from "@/data/productSuites";

/** Minimal header: logo and one action, so a campaign visitor is not pulled into the mega menu. */
function CampaignHeader({ campaign }: { campaign: Campaign }) {
  const { t } = useI18n();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E3E8F0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center px-5 lg:px-6">
        <LocalA href="/" className="flex items-center gap-2">
          <ZedOpsMark tone="light" className="h-[22px] w-auto" />
          <span className="text-[19px] font-extrabold tracking-tight text-brand-navy">
            Zed<span className="text-brand-orange">Ops</span>
          </span>
        </LocalA>
        <div className="ms-auto flex items-center gap-2">
          <LanguageToggle compact />
          <TicketButton href="#campaign-form" track="campaign_header" suite={campaign.suite} className="!text-[14px]">
            {t("Book a demo")}
          </TicketButton>
        </div>
      </div>
    </header>
  );
}

/** Legal-only footer for campaign pages. */
function CampaignFooter() {
  const { t } = useI18n();
  return (
    <footer data-nav-theme="dark" className="bg-[#0E1B33]">
      <div className={`mx-auto flex max-w-[1200px] flex-col gap-4 py-8 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between ${framePad}`}>
        <p>{t("© 2026 ZedOps, Inc. All rights reserved.")}</p>
        <div className="flex flex-wrap items-center gap-5">
          <LocalA href="/privacy" className="hover:text-white">
            {t("Privacy")}
          </LocalA>
          <LocalA href="/terms" className="hover:text-white">
            {t("Terms")}
          </LocalA>
          <button type="button" onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))} className="hover:text-white">
            {t("Cookie settings")}
          </button>
        </div>
      </div>
    </footer>
  );
}

function CampaignBody({ campaign }: { campaign: Campaign }) {
  const { t } = useI18n();
  const isMobile = useIsMobile();
  const suite = productSuites[campaign.suite];
  // Kept out of the index (copy overlaps the product pages by design); still shareable with a card.
  useSEO({ title: campaign.title, description: campaign.description, noindex: true, robots: "noindex, follow" });

  // The URL's own ?campaign= wins (e.g. a variant), else the page slug names the campaign.
  const [campaignName, setCampaignName] = useState(campaign.slug);
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("campaign");
    if (fromUrl) setCampaignName(fromUrl);
    trackEvent("product_view", { product_suite: campaign.suite, page_type: "campaign", campaign_name: fromUrl ?? campaign.slug });
  }, [campaign.slug, campaign.suite]);

  const modules = suite.modules.filter((m) => campaign.modules.includes(m.name));

  return (
    <>
      <section className="relative bg-white">
        <div className={`mx-auto grid max-w-[1200px] gap-10 pt-[112px] pb-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:border-x lg:border-[#E8ECF2] lg:pt-[128px] lg:pb-20 ${framePad}`}>
          <div>
            <Eyebrow tag={suite.code}>{t(campaign.eyebrow)}</Eyebrow>
            <h1 className="mt-6 text-[38px] font-medium leading-[1.04] tracking-[-0.045em] text-brand-navy [text-wrap:balance] sm:text-[50px]">
              {t(campaign.headline)} <Muted>{t(campaign.secondLine)}</Muted>
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-[1.6] text-[#4D5E77]">{t(campaign.intro)}</p>
            <ul className="mt-8 space-y-3">
              {campaign.pains.map((pain) => (
                <li key={pain.title} className="flex items-start gap-3">
                  <CircleAlert size={16} strokeWidth={2.2} className="mt-1 shrink-0 text-[#C2410C]" aria-hidden />
                  <span>
                    <span className="block text-[15.5px] font-medium text-brand-navy">{t(pain.title)}</span>
                    <span className="block text-[14.5px] leading-[1.55] text-[#5E6C84]">{t(pain.body)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div id="campaign-form" className="scroll-mt-[90px] rounded-xl border border-[#E3E8F0] bg-white p-6 shadow-[0_24px_60px_-36px_rgba(14,27,51,0.35)] sm:p-8">
            <h2 className="mb-6 text-[22px] font-medium tracking-[-0.025em] text-brand-navy">{t(campaign.formTitle)}</h2>
            <LeadCaptureForm
              form="campaign"
              presetSuites={[campaign.suite]}
              presetCountry={campaign.country}
              campaign={campaignName}
              submitLabel="Book a demo"
              successTitle="Thanks, we have your details."
              successBody="We will email you within one business day to arrange your demo."
            />
          </div>
        </div>
      </section>

      <Section tone="mist" labelledBy="campaign-product-title">
        <div className={`pt-16 pb-10 lg:pt-20 ${framePad}`}>
          <SplitHeader
            id="campaign-product-title"
            title={
              <>
                {suite.code} {t(suite.name)}. <Muted>{t(suite.focus)}.</Muted>
              </>
            }
            body={t(suite.hero.intro)}
          />
        </div>
        <motion.div {...scrollMotionProps(isMobile, { y: 20, duration: 0.5 })} className="px-5 pb-14 sm:px-8 lg:px-14">
          <ProductScreens screens={suite.screens} sceneId={suite.sceneId} />
        </motion.div>
      </Section>

      <Section labelledBy="campaign-modules-title">
        <div className={`pt-16 pb-10 lg:pt-20 ${framePad}`}>
          <h2 id="campaign-modules-title" className="text-[30px] font-medium leading-[1.1] tracking-[-0.04em] text-brand-navy sm:text-[38px]">
            {t("What you get")}
          </h2>
        </div>
        <ul className={`grid gap-px border-t border-[#E8ECF2] bg-[#E8ECF2] sm:grid-cols-2 ${modules.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
          {modules.map((module) => (
            <li key={module.name} className={`bg-white p-6 sm:p-8 sm:[&:last-child:nth-child(odd)]:col-span-2 ${modules.length % 3 === 0 ? "lg:[&:last-child:nth-child(odd)]:col-span-1" : ""}`}>
              <h3 className="text-[18px] font-medium tracking-[-0.02em] text-brand-navy">{t(module.name)}</h3>
              <p className="mt-1.5 text-[14.5px] text-[#616D82]">{t(module.summary)}</p>
              <ul className="mt-4 space-y-2">
                {module.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-2.5 text-[14px] text-[#2B3A55]">
                    <Check size={14} strokeWidth={2.4} className="mt-[3px] shrink-0 text-brand-orange" aria-hidden />
                    {t(capability)}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <ModuleCapabilities
        isMobile={isMobile}
        heading={{ id: "campaign-benefits", label: "", title: t("What changes for your team."), body: t(suite.adoption.standalone) }}
        features={suite.benefits.map((b) => ({ title: b.title, bullets: [b.body] }))}
      />

      <TrustBand id="campaign-trust-title" />

      <ModuleClosingCta
        isMobile={isMobile}
        id="campaign-cta-title"
        title={suite.cta.title}
        body={suite.cta.body}
        primary={{ label: "Book a demo", href: "#campaign-form" }}
        secondary={{ label: "Explore the product", href: `/products/${suite.id}` }}
        track="campaign_closing"
        suite={suite.id}
      />
    </>
  );
}

/** /lp/:slug - campaign landing pages from src/data/campaigns.ts. */
export default function CampaignPage({ params }: RouteComponentProps<{ slug: string }>) {
  const campaign = getCampaign(params.slug);
  if (!campaign) return <NotFound />;
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-brand-navy">
      <CampaignHeader campaign={campaign} />
      <main id="main">
        <CampaignBody campaign={campaign} />
      </main>
      <CampaignFooter />
    </div>
  );
}
