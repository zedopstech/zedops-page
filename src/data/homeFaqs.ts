import type { FaqEntryData } from "@/components/shared/Faq";

/** Home page FAQ. Answers only state what the product and company pages already establish. */
export const homeFaqs: readonly FaqEntryData[] = [
  {
    q: "What is ZedOps?",
    a: "A modular construction management platform for MEP and EPC contractors. Four product suites (Pre-Construction, Supply Chain, Site Execution and Financial Control) work on one project record, with Zed Core and Zed AI underneath.",
  },
  {
    q: "Do we have to adopt all four suites?",
    a: "No. Start with the suite that solves today's biggest problem and add others later. Every suite runs on Zed Core, so your projects, people and vendors carry over.",
  },
  {
    q: "Who is ZedOps built for?",
    a: "MEP and EPC contractors first, along with general contractors, owners and developers, project managers and consultants running live construction work.",
  },
  {
    q: "Is there a mobile app for site teams?",
    a: "Yes. Site teams use the ZedOps mobile app for daily logs, material requests, approvals, tasks, time cards, snags, inspections and incidents.",
  },
  {
    q: "How is our project data protected?",
    a: "Each organisation runs on its own dedicated database, with role-based access, two-factor sign-in and an activity log of changes. The Security page has the details.",
  },
  {
    q: "What does Zed AI do?",
    a: "It answers questions, drafts daily logs and briefs, extracts quotations and contract obligations, and flags schedule and budget risk, all on your own project data and within each user's permissions.",
  },
];
