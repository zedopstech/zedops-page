import routes from "@/config/campaignRoutes.json";
import type { SuiteId, TitledText } from "@/types/productSuite";

/**
 * Campaign landing pages (/lp/<slug>). Head copy, languages and indexing live in
 * src/config/campaignRoutes.json (shared with the build); the page body lives here.
 *
 * Capabilities are not written here: each campaign names module groups of its suite and the
 * page pulls their capability lists from src/data/productSuites.ts, so the claims on a campaign
 * can never go further than the product pages. Same rules apply: no statistics, no customer
 * names, no pricing, no regional compliance claims.
 */
export interface Campaign {
  slug: string;
  suite: SuiteId;
  eyebrow: string;
  headline: string;
  secondLine: string;
  intro: string;
  pains: readonly TitledText[];
  /** Module group names from the suite (productSuites[suite].modules[].name). */
  modules: readonly string[];
  /** Pre-selected country on the form, for regional campaigns. */
  country?: string;
  formTitle: string;
  title: string;
  description: string;
  langs: readonly string[];
}

const body: Record<string, Omit<Campaign, "slug" | "suite" | "title" | "description" | "langs">> = {
  "supply-chain-mep": {
    eyebrow: "Supply chain for MEP contractors",
    headline: "Know where every material request stands.",
    secondLine: "From site to stock.",
    intro: "Zed-SC connects material requests, RFQs, purchase orders, deliveries and stock for MEP contractors, with every approval on one record.",
    pains: [
      { title: "Requests lost in chat", body: "Site teams send material needs by phone and message, and procurement rebuilds them by hand." },
      { title: "Quotes compared in spreadsheets", body: "Vendor prices arrive by email and the comparison lives in one person's file." },
      { title: "Deliveries not matched to orders", body: "Goods arrive on site without a clear link to the order they fulfil." },
    ],
    modules: ["Requests", "Procurement", "Material management", "Inventory"],
    formTitle: "See Zed-SC on your projects",
  },
  "procurement-saudi-arabia": {
    eyebrow: "Procurement for contractors in Saudi Arabia",
    headline: "Procurement your whole team can see.",
    secondLine: "Request to purchase order.",
    intro: "Run material and purchase requests, RFQs, vendor quotations and purchase orders for your projects in Saudi Arabia on one connected record, with approvals on file.",
    pains: [
      { title: "Approvals outside any system", body: "Requests are approved by message, so nobody can show who agreed to what." },
      { title: "Vendors answer in different formats", body: "Quotations arrive as PDFs and emails and have to be re-typed to compare." },
      { title: "Committed spend found too late", body: "Orders are raised without a live view of what the project has already committed." },
    ],
    modules: ["Requests", "Procurement", "Commitments"],
    country: "Saudi Arabia",
    formTitle: "Book a procurement demo",
  },
  "site-execution": {
    eyebrow: "Site execution management",
    headline: "Every site, every day, on record.",
    secondLine: "From the office or the field.",
    intro: "Zed-SE brings schedules, daily logs, attendance, inspections and snags onto one project record, with a mobile app for site teams.",
    pains: [
      { title: "Daily reports written from memory", body: "Site diaries are filled in at night and arrive late, if at all." },
      { title: "Attendance on paper", body: "Time sheets are reconciled at month end, long after anyone can check them." },
      { title: "Snags tracked in separate lists", body: "Inspections, incidents and snags live in different files with no clear owner." },
    ],
    modules: ["Planning & scheduling", "Daily intelligence", "Workforce", "Safety & quality", "Snag management"],
    formTitle: "See Zed-SE on a site day",
  },
  "estimation-takeoff": {
    eyebrow: "Construction estimation and takeoff",
    headline: "From drawing to tender, in one estimate.",
    secondLine: "No re-typing.",
    intro: "Zed-PC lets estimators measure on the drawing, price the BOQ on company rates and issue the proposal from the same estimate.",
    pains: [
      { title: "Quantities re-typed from drawings", body: "Measurements are taken on paper or PDF and keyed into spreadsheets by hand." },
      { title: "Every estimator has their own rates", body: "Prices come from whichever past estimate is closest, so tenders are inconsistent." },
      { title: "Revisions mean starting again", body: "A new drawing issue means re-measuring rather than updating what changed." },
    ],
    modules: ["Takeoff", "Estimation", "Proposal"],
    formTitle: "See Zed-PC on your drawings",
  },
  "cost-control": {
    eyebrow: "Construction cost and financial control",
    headline: "Know your committed cost before the invoice arrives.",
    secondLine: "Budget to closeout.",
    intro: "Zed-FC starts the budget from the estimate, shows purchase orders as committed cost and keeps payment requests and invoices against cost codes.",
    pains: [
      { title: "The budget is a static spreadsheet", body: "It is copied from the tender once and drifts from reality every week." },
      { title: "Commitments seen too late", body: "Cost becomes visible when invoices land, not when orders are raised." },
      { title: "Payments approved without context", body: "Payment requests are signed off without the budget line in view." },
    ],
    modules: ["Budget", "Commitment integration", "Invoice"],
    formTitle: "See Zed-FC on a live budget",
  },
};

export const campaigns: readonly Campaign[] = routes.campaigns.map((route) => {
  const content = body[route.slug];
  if (!content) throw new Error(`campaigns.ts has no content for ${route.slug}`);
  return {
    ...content,
    slug: route.slug,
    suite: route.suite as SuiteId,
    title: route.title,
    description: route.description,
    langs: route.langs,
  };
});

export function getCampaign(slug: string): Campaign | undefined {
  return campaigns.find((c) => c.slug === slug);
}
