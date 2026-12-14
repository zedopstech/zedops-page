import { ArrowUpRight, Boxes } from "lucide-react";
import { LocalA } from "@/components/LocalLink";
import { useSEO } from "@/hooks/useSEO";
import { useI18n } from "@/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";
import PageHero from "@/components/PageHero";
import { framePad, GhostButton, Highlight, Muted, Section, SplitHeader, TicketButton } from "@/components/design-system/primitives";
import EpecLifecycle from "@/components/product/EpecLifecycle";
import SuiteGrid from "@/components/product/SuiteGrid";
import AdoptionPaths from "@/components/product/AdoptionPaths";
import TrustBand from "@/components/product/TrustBand";
import PlatformFoundation from "@/components/product/PlatformFoundation";
import { moduleSuite, productSuites, productsHubSeo, SUITE_ORDER } from "@/data/productSuites";
import { platformFeatureSections } from "@/data/platformFeatures";

/** Module detail pages grouped by the suite they belong to; anything unmapped is Zed Core. */
function moduleDirectory() {
  const groups = new Map<string, { label: string; modules: { id: string; title: string }[] }>();
  for (const sid of SUITE_ORDER) groups.set(sid, { label: `${productSuites[sid].code} · ${productSuites[sid].name}`, modules: [] });
  groups.set("core", { label: "Zed Core", modules: [] });
  for (const section of platformFeatureSections) {
    groups.get(moduleSuite[section.id] ?? "core")!.modules.push({ id: section.id, title: section.title });
  }
  return [...groups.values()];
}

export default function ProductsHubPage() {
  const { t } = useI18n();
  useSEO(productsHubSeo);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-brand-navy">
      <Navbar />
      <main id="main">
        <PageHero
          pill={t("Products")}
          PillIcon={Boxes}
          title={
            <>
              {t("One platform.")} <Muted>{t("Four connected product suites.")}</Muted>
            </>
          }
          subtitle={t("Pre-construction, supply chain, site execution and financial control for MEP and EPC contractors. Start with one suite or run them all on the same project record.")}
        >
          <div className="flex flex-wrap gap-3">
            <TicketButton href="/demo" track="products_hero">
              {t("Book a demo")}
            </TicketButton>
            <GhostButton href="/products/enterprise" track="products_hero" suite="enterprise">
              {t("ZedOps Enterprise")}
            </GhostButton>
          </div>
        </PageHero>

        <EpecLifecycle id="hub-epec-title" tone="mist" />

        <SuiteGrid
          id="hub-suites-title"
          title={
            <>
              {t("Four suites.")} <Highlight>{t("One record.")}</Highlight>
            </>
          }
          body={t("Each suite covers one part of the lifecycle and shares projects, people, vendors and cost codes with the others.")}
          track="products_suites"
        />

        <PlatformFoundation id="hub-foundation-title" />

        <Section labelledBy="hub-modules-title">
          <div className={`pt-20 pb-12 lg:pt-28 lg:pb-14 ${framePad}`}>
            <SplitHeader
              id="hub-modules-title"
              title={t("Every module, by suite.")}
              body={t("Dive into the detail of each module. Every one runs on the same project record.")}
              cta={
                <LocalA href="/solutions" className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand-navy hover:text-brand-orange">
                  {t("All capabilities")} <ArrowUpRight size={15} aria-hidden />
                </LocalA>
              }
            />
          </div>
          <div className="grid gap-px border-t border-[#E8ECF2] bg-[#E8ECF2] sm:grid-cols-2 lg:grid-cols-5">
            {moduleDirectory().map((group) => (
              <div key={group.label} className="bg-white p-6 sm:p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5F6B80]">{t(group.label)}</p>
                <ul className="mt-4 space-y-2.5">
                  {group.modules.map((module) => (
                    <li key={module.id}>
                      <LocalA href={`/platform/module/${module.id}`} className="text-[14.5px] text-brand-navy hover:text-brand-orange">
                        {t(module.title)}
                      </LocalA>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <AdoptionPaths id="hub-adoption-title" requires={productSuites.enterprise.adoption.requires} />
        <TrustBand id="hub-trust-title" />
        <FinalCTA title="See the suites that matter to you." body="Tell us which suites you are interested in and we will tailor the demo to your projects." />
      </main>
      <Footer />
    </div>
  );
}
