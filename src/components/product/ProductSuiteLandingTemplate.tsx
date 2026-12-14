import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { LocalA } from "@/components/LocalLink";
import { t } from "@/i18n";
import { trackEvent } from "@/lib/analytics";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { framePad, Muted, Section, SplitHeader } from "@/components/design-system/primitives";
import { ModuleCapabilities, ModuleClosingCta, ModuleComparison, ModuleHero, ModuleWorkflowTabs } from "@/components/module/ModuleSections";
import { FaqSection } from "@/components/shared/Faq";
import { integrationLabel } from "@/data/productSuites";
import type { ProductSuite, SuiteModule } from "@/types/productSuite";
import AdoptionPaths from "./AdoptionPaths";
import ProductBreadcrumb from "./ProductBreadcrumb";
import ProductScreens from "./ProductScreens";
import TrustBand from "./TrustBand";

function moduleLink(module: SuiteModule): string | undefined {
  return module.href ?? (module.moduleId ? `/platform/module/${module.moduleId}` : undefined);
}

/** Who the suite is for: departments and roles as two short lists. */
function Audience({ suite, isMobile }: { suite: ProductSuite; isMobile: boolean }) {
  const id = `${suite.id}-audience-title`;
  return (
    <Section labelledBy={id}>
      <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })} className={`grid gap-8 py-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:py-14 ${framePad}`}>
        <h2 id={id} className="text-[24px] font-medium leading-[1.2] tracking-[-0.03em] text-brand-navy sm:text-[28px]">
          {t("Built for")} <Muted>{t("the teams who own this work.")}</Muted>
        </h2>
        <dl className="grid gap-6 sm:grid-cols-2">
          {([
            ["Departments", suite.audience.departments],
            ["Roles", suite.audience.roles],
          ] as const).map(([label, items]) => (
            <div key={label}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5F6B80]">{t(label)}</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="rounded-md border border-[#E3E8F0] bg-[#F7F8FA] px-2.5 py-1 text-[13px] font-medium text-[#3D4F6E]">
                    {t(item)}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </Section>
  );
}

/** Module groups with their full capability lists and a link to the module's detail page. */
function SuiteModules({ suite, isMobile }: { suite: ProductSuite; isMobile: boolean }) {
  const id = `${suite.id}-modules-title`;
  const cols = suite.modules.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <Section id={`${suite.id}-capabilities`} labelledBy={id} className="scroll-mt-[100px]">
      <div className={`pt-20 pb-12 lg:pt-28 lg:pb-14 ${framePad}`}>
        <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })}>
          <SplitHeader
            id={id}
            title={
              <>
                {t("What's in")} {suite.code}
              </>
            }
            body={t("Each module is part of the same project record, so work moves between them without re-keying.")}
          />
        </motion.div>
      </div>
      <ul className={`grid gap-px border-t border-[#E8ECF2] bg-[#E8ECF2] sm:grid-cols-2 ${cols}`}>
        {suite.modules.map((module, index) => {
          const href = moduleLink(module);
          return (
            <motion.li
              key={module.name}
              {...scrollMotionProps(isMobile, { y: 16, duration: 0.45, delay: (index % 3) * 0.05 })}
              className={`flex flex-col bg-white p-6 sm:p-8 sm:[&:last-child:nth-child(odd)]:col-span-2 ${cols === "lg:grid-cols-3" ? "lg:[&:last-child:nth-child(odd)]:col-span-1" : ""}`}
            >
              <span className="font-mono text-[11px] text-[#677388]">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-[19px] font-medium tracking-[-0.02em] text-brand-navy">{t(module.name)}</h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#616D82]">{t(module.summary)}</p>
              <ul className="mt-5 space-y-2">
                {module.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#2B3A55]">
                    <Check size={14} strokeWidth={2.4} className="mt-[3px] shrink-0 text-brand-orange" aria-hidden />
                    {t(capability)}
                  </li>
                ))}
              </ul>
              {href ? (
                <LocalA href={href} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[13.5px] font-semibold text-brand-navy hover:text-brand-orange">
                  {t(module.href ? "Explore" : "Module details")}
                  <ArrowUpRight size={14} aria-hidden />
                </LocalA>
              ) : null}
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}

/** How the suite connects to the other suites, Zed Core and Zed AI. */
function Integrations({ suite, isMobile }: { suite: ProductSuite; isMobile: boolean }) {
  const id = `${suite.id}-integrations-title`;
  return (
    <Section tone="mist" labelledBy={id}>
      <div className={`pt-20 pb-12 lg:pt-28 lg:pb-14 ${framePad}`}>
        <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })}>
          <SplitHeader
            id={id}
            title={
              <>
                {t("Works on its own.")} <Muted>{t("Better connected.")}</Muted>
              </>
            }
            body={t("What changes when this suite runs alongside the rest of ZedOps.")}
          />
        </motion.div>
      </div>
      <ul className="grid gap-px border-t border-[#E3E8F0] bg-[#E3E8F0] sm:grid-cols-2">
        {suite.integrations.map((item) => {
          const label = integrationLabel(item.target);
          return (
            <li key={item.target} className="bg-[#F7F8FA]">
              <LocalA href={label.href} className="group flex h-full items-start justify-between gap-6 px-6 py-6 transition-colors hover:bg-white sm:px-8">
                <span>
                  <span className="block text-[13px] font-semibold text-[#C2410C]">
                    {label.code} <span className="font-medium text-[#5F6B80]">· {t(label.name)}</span>
                  </span>
                  <span className="mt-1.5 block text-[15.5px] leading-[1.5] text-brand-navy">{t(item.body)}</span>
                </span>
                <ArrowUpRight size={16} className="mt-1 shrink-0 text-[#677388] group-hover:text-brand-orange" aria-hidden />
              </LocalA>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/** Use cases as a numbered row: scenario first, then what it looks like in ZedOps. */
function UseCases({ suite, isMobile }: { suite: ProductSuite; isMobile: boolean }) {
  const id = `${suite.id}-usecases-title`;
  return (
    <Section labelledBy={id}>
      <div className={`grid gap-10 py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:py-24 ${framePad}`}>
        <motion.h2
          {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })}
          id={id}
          className="max-w-[14ch] text-[32px] font-medium leading-[1.08] tracking-[-0.04em] text-brand-navy sm:text-[40px]"
        >
          {t("Where teams use")} {suite.code}
        </motion.h2>
        <ol className="divide-y divide-[#E8ECF2] border-y border-[#E8ECF2]">
          {suite.useCases.map((useCase, index) => (
            <li key={useCase.title} className="grid gap-2 py-6 sm:grid-cols-[48px_minmax(0,1fr)]">
              <span className="font-mono text-[12px] text-[#677388]">{String(index + 1).padStart(2, "0")}</span>
              <span>
                <span className="block text-[18px] font-medium tracking-[-0.02em] text-brand-navy">{t(useCase.title)}</span>
                <span className="mt-1.5 block max-w-[60ch] text-[15px] leading-[1.6] text-[#5E6C84]">{t(useCase.body)}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/**
 * Data-driven landing page for a product suite (and Enterprise). All copy comes from
 * src/data/productSuites.ts; the sections reuse the module page building blocks.
 */
export default function ProductSuiteLandingTemplate({ suite }: { suite: ProductSuite }) {
  const isMobile = useIsMobile();
  const demoHref = `/demo?suite=${suite.id}`;

  useEffect(() => {
    trackEvent("product_view", { product_suite: suite.id, page_type: "product" });
  }, [suite.id]);

  const benefits = useMemo(() => suite.benefits.map((b) => ({ title: b.title, bullets: [b.body] })), [suite]);
  const tabs = useMemo(() => suite.workflow.steps.map((s) => ({ label: s.label, title: s.title, body: s.body })), [suite]);

  return (
    <>
      <ModuleHero
        isMobile={isMobile}
        tag={suite.code}
        eyebrow={suite.name}
        breadcrumb={<ProductBreadcrumb trail={[{ label: "Products", href: "/products" }, { label: suite.code }]} />}
        title={
          <>
            {t(suite.hero.headline)} <Muted>{t(suite.hero.secondLine)}</Muted>
          </>
        }
        body={suite.hero.intro}
        product={<ProductScreens screens={suite.screens} sceneId={suite.sceneId} eager />}
        capabilitiesId={`${suite.id}-capabilities`}
        primary={{ label: "Book a demo", href: demoHref }}
        track="product_hero"
        suite={suite.id}
      />
      <Audience suite={suite} isMobile={isMobile} />
      <ModuleComparison
        isMobile={isMobile}
        heading={{ id: `${suite.id}-comparison-title`, label: "", title: t("The problems it solves."), body: t("What this work looks like before and after it runs on ZedOps.") }}
        before={suite.before.map((title) => ({ title }))}
        after={suite.after.map((title) => ({ title }))}
        beforeLabel="Without a connected system"
        afterLabel={`${t("With")} ${suite.code}`}
      />
      <SuiteModules suite={suite} isMobile={isMobile} />
      <ModuleWorkflowTabs isMobile={isMobile} heading={{ id: `${suite.id}-workflow-title`, label: "", title: suite.workflow.title, body: suite.workflow.body }} tabs={tabs} />
      <ModuleCapabilities
        isMobile={isMobile}
        heading={{ id: `${suite.id}-benefits`, label: "", title: t("What your team gets."), body: t("Operational and business outcomes, without the spreadsheet in between.") }}
        features={benefits}
      />
      <AdoptionPaths id={`${suite.id}-adoption-title`} standalone={suite.adoption.standalone} requires={suite.adoption.requires} showEnterpriseCta={suite.id !== "enterprise"} />
      <Integrations suite={suite} isMobile={isMobile} />
      <UseCases suite={suite} isMobile={isMobile} />
      <TrustBand id={`${suite.id}-trust-title`} />
      <FaqSection id={`${suite.id}-faq-title`} title={t("Questions about") + " " + suite.code} body={t("Short answers. For anything else, talk to our team.")} items={suite.faqs} />
      <ModuleClosingCta
        isMobile={isMobile}
        id={`${suite.id}-cta-title`}
        title={suite.cta.title}
        body={suite.cta.body}
        primary={{ label: "Book a demo", href: demoHref }}
        secondary={{ label: "Contact sales", href: "/contact?topic=sales" }}
        track="product_closing"
        suite={suite.id}
      />
    </>
  );
}

