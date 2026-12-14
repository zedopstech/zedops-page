import { useMemo } from "react";
import { t } from "@/i18n";
import { Calculator, ClipboardList, FolderOpen, GanttChart, Landmark, Package, Settings2, ShieldCheck, Users } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import type { PlatformFeatureSection } from "@/data/platformFeatures";
import { platformFeatureSections } from "@/data/platformFeatures";
import { moduleLandingContent } from "@/data/moduleLandingContent";
import type { ModuleFeature, ModuleWorkflowTab } from "./ModuleSections";
import { ModuleCapabilities, ModuleClosingCta, ModuleComparison, ModuleConnected, ModuleHero, ModuleWorkflowTabs } from "./ModuleSections";
import { Highlight, Muted } from "@/components/design-system/primitives";
import { moduleScenes } from "@/components/mocks/scenes";
import ProductBreadcrumb from "@/components/product/ProductBreadcrumb";
import { moduleSuite, productHref, productSuites } from "@/data/productSuites";

type FeatureItem = PlatformFeatureSection["items"][number];

export function getLandingSection(id: string): PlatformFeatureSection | undefined {
  return platformFeatureSections.find((section) => section.id === id);
}

/** Products / Zed-XX / Module, so every module page points back to the suite it belongs to. */
export function moduleTrail(id: string, title: string): { label: string; href?: string }[] {
  const suiteId = moduleSuite[id];
  const parent = suiteId ? { label: productSuites[suiteId].code, href: productHref(suiteId) } : { label: "Zed Core" };
  return [{ label: "Products", href: "/products" }, parent, { label: title }];
}

const connectedIcons: Record<string, typeof Calculator> = {
  core: Users,
  projects: FolderOpen,
  estimation: Calculator,
  "planning-execution": GanttChart,
  "daily-intelligence": ClipboardList,
  "quality-safety-closeout": ShieldCheck,
  finance: Landmark,
  "supply-chain": Package,
  settings: Settings2,
};

const connectedIds = ["core", "projects", "estimation", "planning-execution", "daily-intelligence", "quality-safety-closeout", "finance", "supply-chain", "settings"];

function shortSentence(value: string): string {
  return value.split(/(?<=[.!?])\s+/)[0]?.trim() ?? value;
}

function featureBullets(item: FeatureItem): string[] {
  const first = item.summary.replace(/\s+-\s+/g, " — ").trim();
  const next = shortSentence(item.detail).replace(/\s+-\s+/g, " — ").trim();
  return next && next !== first ? [first, next] : [first];
}

function ModuleProductPreview({ id }: { id: string }) {
  const [A, B] = moduleScenes[id] ?? moduleScenes.core!;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="mx-auto w-full max-w-[520px]"><A /></div>
      <div className="mx-auto hidden w-full max-w-[520px] lg:block"><B /></div>
    </div>
  );
}

export default function ModuleLandingTemplate({ section }: { section: PlatformFeatureSection }) {
  const isMobile = useIsMobile();
  const content = moduleLandingContent[section.id];
  const features: ModuleFeature[] = useMemo(() => section.items.map((item) => ({ title: item.name, bullets: featureBullets(item) })), [section]);
  const workflowTabs: ModuleWorkflowTab[] = useMemo(() => section.items.slice(0, 5).map((item) => ({ label: item.name, title: item.summary, body: item.detail })), [section]);
  if (!content) return null;
  const related = connectedIds.filter((id) => id !== section.id).slice(0, 6).map((id) => { const found = getLandingSection(id); return { label: found?.title ?? id, icon: connectedIcons[id] ?? FolderOpen, href: `/platform/module/${id}` }; });
  return <>
    <ModuleHero isMobile={isMobile} breadcrumb={<ProductBreadcrumb trail={moduleTrail(section.id, section.title)} />} suite={moduleSuite[section.id]} eyebrow={content.eyebrow} title={<>{t(content.headline)} <Muted>{t(content.secondLine)}</Muted></>} body={content.intro} product={<ModuleProductPreview id={section.id} />} productCaption="Illustrative product views" capabilitiesId={`${section.id}-capabilities`} />
    <ModuleCapabilities isMobile={isMobile} heading={{ id: `${section.id}-capabilities`, label: `Built for ${content.eyebrow.toLowerCase()}`, title: content.capabilityTitle, body: content.capabilityBody }} features={features} />
    <ModuleWorkflowTabs isMobile={isMobile} heading={{ id: `${section.id}-workflow-title`, label: `${content.eyebrow} workflow`, title: content.workflowTitle, body: content.workflowBody }} tabs={workflowTabs} />
    <ModuleComparison isMobile={isMobile} heading={{ id: `${section.id}-comparison-title`, label: "Before and after", title: content.comparisonTitle, body: "Keep the work and the decisions behind it connected." }} before={content.before.map((title) => ({ title }))} after={content.after.map((title) => ({ title }))} beforeLabel="Fragmented workflow" afterTone="dark" />
    <ModuleConnected isMobile={isMobile} heading={{ id: `${section.id}-connected-title`, label: "Connected across ZedOps", title: <>{t("Keep this work in")} <Highlight>{t("project context.")}</Highlight></>, body: "The same project record connects the teams and modules that depend on this work." }} sourceTitle={content.sourceTitle} sourceBody={content.sourceBody} modules={related} />
    <ModuleClosingCta isMobile={isMobile} id={`${section.id}-cta-title`} label="See it with your own workflow" title={content.ctaTitle} body={content.ctaBody} />
  </>;
}
