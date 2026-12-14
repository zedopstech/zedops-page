import { useSEO } from "@/hooks/useSEO";
import { useI18n } from "@/i18n";
import { useIsMobile } from "@/hooks/use-mobile";
import Navbar from "@/components/Navbar";
import HomeHero from "@/components/home/HomeHero";
import HomeLogoStrip from "@/components/home/HomeLogoStrip";
import HomeChallenges from "@/components/home/HomeChallenges";
import HomeZedAI from "@/components/home/HomeZedAI";
import HomeIndustries from "@/components/home/HomeIndustries";
import HomeProductTour from "@/components/home/HomeProductTour";
import HomeMobile from "@/components/home/HomeMobile";
import HomeCTA from "@/components/home/HomeCTA";
import HomeMetrics from "@/components/home/HomeMetrics";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import Footer from "@/components/Footer";
import { Highlight, Muted } from "@/components/design-system/primitives";
import { ModuleWorkflowTabs } from "@/components/module/ModuleSections";
import EpecLifecycle from "@/components/product/EpecLifecycle";
import SuiteGrid from "@/components/product/SuiteGrid";
import AdoptionPaths from "@/components/product/AdoptionPaths";
import PlatformFoundation from "@/components/product/PlatformFoundation";
import TrustBand from "@/components/product/TrustBand";
import { FaqSection, faqJsonLd } from "@/components/shared/Faq";
import { productSuites } from "@/data/productSuites";
import { homeFaqs } from "@/data/homeFaqs";

/**
 * Home page. ZedOps as one platform with four product suites along the EPEC lifecycle
 * (Estimate → Procure → Execute → Control). Section components live in src/components/home/
 * and src/components/product/ (shared with the product pages).
 */
export default function Home() {
  const { t } = useI18n();
  const isMobile = useIsMobile();
  useSEO({
    title: "ZedOps – Construction Management Platform for MEP & EPC Contractors",
    description: "One platform for every stage of construction execution: pre-construction, supply chain, site execution and financial control, built for MEP and EPC contractors.",
    jsonLd: faqJsonLd(homeFaqs),
  });
  const enterprise = productSuites.enterprise;
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-brand-navy antialiased">
      <Navbar />
      {/* One main landmark for the page. Lighthouse's SEO audit flags a document
          with no <main>, and it gives screen-reader users a single skip target
          past the navigation. */}
      <main id="main">
        {/* Order follows docs/WEBSITE-RESTRUCTURE-PLAN.md §5. Metrics and testimonials only
            render once they have published, verified entries. */}
        <HomeHero />
        <HomeLogoStrip />
        <HomeMetrics />
        <HomeChallenges />
        <EpecLifecycle id="home-epec-title" tone="mist" />
        <SuiteGrid
          id="home-suites-title"
          title={
            <>
              {t("Four product suites.")} <Highlight>{t("One project record.")}</Highlight>
            </>
          }
          body={t("Each suite covers one part of the construction lifecycle and shares projects, people, vendors and cost codes with the others.")}
          track="home_suites"
        />
        <ModuleWorkflowTabs
          isMobile={isMobile}
          heading={{
            id: "home-flow-title",
            label: "",
            title: (
              <>
                {t("One project, four suites.")} <Muted>{t("Nothing re-keyed.")}</Muted>
              </>
            ),
            body: enterprise.workflow.body,
          }}
          tabs={enterprise.workflow.steps}
        />
        <AdoptionPaths id="home-adoption-title" tone="white" requires={enterprise.adoption.requires} />
        <HomeZedAI />
        <PlatformFoundation id="home-foundation-title" />
        <HomeIndustries />
        <HomeProductTour />
        <HomeMobile />
        <TrustBand id="home-trust-title" />
        <HomeTestimonials />
        <FaqSection id="home-faq-title" title={t("Common questions")} body={t("Short answers about the platform. For anything else, talk to our team.")} items={homeFaqs} />
        <HomeCTA />
      </main>
      <Footer />
    </div>
  );
}
