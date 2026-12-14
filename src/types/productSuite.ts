import type { LucideIcon } from "lucide-react";

/** The four product suites. Order is the EPEC lifecycle: Estimate → Procure → Execute → Control. */
export type SuiteId = "pre-construction" | "supply-chain" | "site-execution" | "financial-control";

/** Every page under /products/: the four suites plus Enterprise. */
export type ProductPageId = SuiteId | "enterprise";

/** What a capability links into: another suite, or the shared foundation. */
export type IntegrationTarget = SuiteId | "core" | "ai";

export type EpecStage = "Estimate" | "Procure" | "Execute" | "Control";

export interface TitledText {
  title: string;
  body: string;
}

/**
 * A group of capabilities inside a suite (e.g. "Takeoff" in Zed-PC). Only capabilities that
 * exist in the product are listed - planned work belongs on /roadmap, not here.
 */
export interface SuiteModule {
  name: string;
  summary: string;
  capabilities: readonly string[];
  /** Detail page under /platform/module/<id>, when one exists. */
  moduleId?: string;
  /** Explicit link (Enterprise links each group to its suite page). Wins over moduleId. */
  href?: string;
}

export interface SuiteWorkflowStep {
  label: string;
  title: string;
  body: string;
}

/** A real product screenshot. Never a mock: mocks are drawn by components, captioned "Illustrative". */
export interface SuiteScreen {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ProductSuite {
  id: ProductPageId;
  code: string;
  name: string;
  /** Short line used in nav and cards ("From drawing to tender"). */
  focus: string;
  icon: LucideIcon;
  /** EPEC stage, for suites (Enterprise spans all four). */
  stage?: EpecStage;
  hero: { headline: string; secondLine: string; intro: string };
  audience: { departments: readonly string[]; roles: readonly string[] };
  /** Pains (before) and how the suite answers them (after), shown side by side. */
  before: readonly string[];
  after: readonly string[];
  modules: readonly SuiteModule[];
  workflow: { title: string; body: string; steps: readonly SuiteWorkflowStep[] };
  benefits: readonly TitledText[];
  adoption: { standalone: string; requires: string };
  integrations: readonly { target: IntegrationTarget; body: string }[];
  useCases: readonly TitledText[];
  faqs: readonly FaqItem[];
  screens: readonly SuiteScreen[];
  /** Mock scene set from components/mocks/scenes when there is no real screen yet. */
  sceneId: string;
  cta: { title: string; body: string };
}
