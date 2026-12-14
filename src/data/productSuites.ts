import { Calculator, Boxes, HardHat, Landmark, Building2, Layers, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import routesConfig from "@/config/productRoutes.json";
import type { IntegrationTarget, ProductPageId, ProductSuite, SuiteId } from "@/types/productSuite";

/**
 * The ZedOps product suites: the marketing layer above the module pages.
 *
 * RULES FOR THIS FILE
 * - Every capability listed here was checked against the product (origin/stage, 2026-12-14).
 *   Do not add a capability until it ships; planned work goes on /roadmap.
 *   Known gaps, deliberately absent: subcontracts, submittals, change orders, contract value/SOV,
 *   permits-to-work. "RR" in the product means Reserve Request, not Return Request.
 * - Every suite runs on Zed Core (Directory, Projects, Library, Settings, Approvals): in the product
 *   each suite is a tenant module that needs the core modules enabled. Say "start with one suite",
 *   never "works without ZedOps Core".
 * - No pricing, no performance statistics, no customer names.
 * - Page titles/descriptions live in src/config/productRoutes.json (shared with the build).
 */

export const SUITE_ORDER: readonly SuiteId[] = ["pre-construction", "supply-chain", "site-execution", "financial-control"];

const CORE_REQUIREMENT = "Zed Core: your directory, projects, rate library, roles and approvals. Included with every suite.";

export const productSuites: Record<ProductPageId, ProductSuite> = {
  "pre-construction": {
    id: "pre-construction",
    code: "Zed-PC",
    name: "Pre-Construction",
    focus: "From drawing to tender",
    icon: Calculator,
    stage: "Estimate",
    hero: {
      headline: "From drawing to tender.",
      secondLine: "One estimate, start to finish.",
      intro:
        "Measure drawings, build the BOQ on your own rates and send the proposal from the same estimate, so the numbers you tender with are the numbers your project starts with.",
    },
    audience: {
      departments: ["Estimation & tendering", "Pre-construction", "Commercial"],
      roles: ["Estimators", "Quantity surveyors", "Tendering managers", "Commercial managers"],
    },
    before: [
      "Quantities re-typed from drawings into spreadsheets",
      "Rates copied from whichever old estimate is closest",
      "Proposal documents rebuilt by hand for every tender",
      "Revised drawings mean re-measuring from scratch",
      "The awarded estimate never becomes the project budget",
    ],
    after: [
      "Quantities measured on the sheet and linked to BOQ lines",
      "Shared rate library for labour, material, productivity and overhead",
      "Proposals built from the estimate with reusable templates",
      "Revision comparison shows what changed between drawing issues",
      "Approved estimates publish straight to the budget with Zed-FC",
    ],
    modules: [
      {
        name: "Takeoff",
        summary: "Measure on the drawing, not in a spreadsheet.",
        capabilities: [
          "Drawing register with sheet revisions",
          "Length, area, count and formula measurements",
          "Takeoff packages to group scope",
          "Revision comparison between drawing issues",
          "Measurement suggestions from Zed AI",
        ],
        moduleId: "estimation",
      },
      {
        name: "Estimation",
        summary: "A BOQ priced on your own rates.",
        capabilities: [
          "BOQ with bulk import",
          "Rate library for labour, material, productivity and overhead",
          "Productivity-based labour estimation",
          "Estimate revisions and approval",
          "Takeoff quantities linked to BOQ lines",
        ],
        moduleId: "estimation",
      },
      {
        name: "Proposal",
        summary: "The commercial offer, from the same numbers.",
        capabilities: ["Proposal editor built from the estimate", "Reusable proposal templates", "Word export"],
        moduleId: "estimation",
      },
    ],
    workflow: {
      title: "Drawing to tender, in one record.",
      body: "Every step reads from the one before it, so a change upstream is visible downstream.",
      steps: [
        { label: "Drawings", title: "Register the drawing set.", body: "Upload sheets into a drawing register that keeps every revision, so measurements always point at a known issue." },
        { label: "Takeoff", title: "Measure on the sheet.", body: "Record lengths, areas, counts and formula-based quantities directly on the drawing, grouped into packages by scope." },
        { label: "BOQ & rates", title: "Price it on your rates.", body: "Link measured quantities to BOQ lines and price them from the shared library of labour, material, productivity and overhead rates." },
        { label: "Approval", title: "Review before it goes out.", body: "Estimates move through revision and approval, so the version you send is the version that was signed off." },
        { label: "Proposal", title: "Send the offer.", body: "Build the commercial proposal from the approved estimate using your templates, then export it to Word." },
      ],
    },
    benefits: [
      { title: "Traceable quantities", body: "A BOQ quantity can be traced back to the sheet and revision it was measured on." },
      { title: "Consistent pricing", body: "Estimators price from one rate library instead of their own copies of past estimates." },
      { title: "Faster revisions", body: "When drawings are reissued, revision comparison shows what changed instead of starting again." },
      { title: "A budget that starts from the tender", body: "With Zed-FC, the approved estimate becomes the project budget without re-keying." },
    ],
    adoption: {
      standalone: "Run takeoff, estimation and proposals on their own, then add other suites on the same project records when you are ready.",
      requires: CORE_REQUIREMENT,
    },
    integrations: [
      { target: "financial-control", body: "Publish an approved estimate as the project budget." },
      { target: "site-execution", body: "The project you estimated is the project you schedule and report on." },
      { target: "ai", body: "Zed AI suggests measurements on drawings for you to review." },
      { target: "core", body: "Clients, projects and the rate library are shared with every other suite." },
    ],
    useCases: [
      { title: "Tendering an MEP package", body: "Measure the services drawings, price the BOQ on company rates and issue the proposal from one estimate." },
      { title: "Re-pricing after a drawing revision", body: "Compare the new issue with the last one and update only the quantities that moved." },
      { title: "Standard rates across an estimating team", body: "Keep labour, material and productivity rates in one library so every estimator prices the same way." },
    ],
    faqs: [
      { q: "Can we use Zed-PC without the other suites?", a: "Yes. Zed-PC runs on Zed Core, which every suite includes: your directory, projects, rate library and settings. You can add Supply Chain, Site Execution or Financial Control later on the same project records." },
      { q: "What do we measure on?", a: "Takeoff works on PDF drawing sheets uploaded to the project's drawing register, with each revision kept." },
      { q: "Can we bring in an existing BOQ?", a: "Yes. BOQs can be bulk imported and then priced from your rate library." },
      { q: "How does the proposal get produced?", a: "The proposal editor builds from the approved estimate using your templates and exports to Word for final formatting." },
      { q: "How does an estimate become a budget?", a: "With Zed-FC, an approved estimate can be published to the project budget, so cost control starts from the numbers you tendered." },
    ],
    screens: [
      {
        src: "/screenshots/estimation-dashboard-new.png",
        alt: "ZedOps estimation dashboard showing pipeline value, awarded and overdue offers, status distribution and estimations created over time",
        width: 2000,
        height: 1134,
        caption: "Estimation dashboard",
      },
    ],
    sceneId: "projects",
    cta: { title: "See Zed-PC on one of your drawings.", body: "Bring a drawing set and we will walk through takeoff, pricing and the proposal with you." },
  },

  "supply-chain": {
    id: "supply-chain",
    code: "Zed-SC",
    name: "Supply Chain",
    focus: "Connected procurement and material accountability",
    icon: Boxes,
    stage: "Procure",
    hero: {
      headline: "Every request, order and delivery.",
      secondLine: "Accounted for.",
      intro:
        "Take a material need from the site request through RFQ, purchase order, delivery and stock, with approvals and vendor responses on the same record.",
    },
    audience: {
      departments: ["Procurement", "Stores & logistics", "Project controls"],
      roles: ["Procurement managers", "Buyers", "Storekeepers", "Site engineers raising requests"],
    },
    before: [
      "Material requests arrive by phone, chat and paper",
      "Quotations compared in a spreadsheet nobody else can see",
      "Deliveries and goods receipts not matched to the order",
      "No live view of what is in stock at each site",
      "Approvals chased by message, with no record of who agreed",
    ],
    after: [
      "Material, transfer, purchase and reserve requests in one queue",
      "RFQs with vendor quotations side by side",
      "Delivery notes and GRNs received against the purchase order",
      "Stock by warehouse with valuation and counts",
      "Configurable approval workflows with a full history",
    ],
    modules: [
      {
        name: "Requests",
        summary: "Every material need, raised and approved in one place.",
        capabilities: [
          "Material requests (MR)",
          "Transfer requests (TR) between sites and warehouses",
          "Purchase requests (PR)",
          "Reserve requests (RR) for stock",
          "Configurable request types and approval workflows",
        ],
        moduleId: "supply-chain",
      },
      {
        name: "Procurement",
        summary: "From RFQ to the vendor you choose.",
        capabilities: ["RFQs to invited vendors", "Vendor quotations through the vendor portal", "Quotation comparison", "Quotation extraction with Zed AI"],
        moduleId: "supply-chain",
      },
      {
        name: "Commitments",
        summary: "Purchase orders and vendor agreements.",
        capabilities: ["Purchase orders", "Rate contracts with vendors", "Vendor invoices, payments and retention against the PO"],
        moduleId: "supply-chain",
      },
      {
        name: "Material management",
        summary: "What arrived, where it went, and what came back.",
        capabilities: ["Material master catalogue", "Delivery notes and goods receipt (GRN)", "Material issues and returns", "Purchase returns to vendors", "Physical verification"],
        moduleId: "supply-chain",
      },
      {
        name: "Inventory",
        summary: "Stock you can trust, by warehouse.",
        capabilities: ["Stock by warehouse and project", "Inventory valuation", "Stock transactions and activity log"],
        moduleId: "supply-chain",
      },
    ],
    workflow: {
      title: "Request to site, without the gaps.",
      body: "Each document is created from the one before it, so quantities, vendors and approvals carry through.",
      steps: [
        { label: "Request", title: "Raise the need.", body: "Site teams raise material, transfer, purchase or reserve requests from the web or the mobile app." },
        { label: "Approval", title: "Approve it on record.", body: "Requests follow your approval workflow, with every decision and comment kept on the request." },
        { label: "RFQ & quotes", title: "Ask the market.", body: "Send RFQs to vendors, collect quotations through the vendor portal and compare them side by side." },
        { label: "Purchase order", title: "Commit the spend.", body: "Raise the purchase order from the chosen quotation. With Zed-FC, it shows against the budget as committed cost." },
        { label: "Receipt & issue", title: "Receive and issue.", body: "Record delivery notes and goods receipts against the PO, update stock and issue material to site." },
      ],
    },
    benefits: [
      { title: "One queue for every request", body: "Procurement sees every open request and its approval state without chasing messages." },
      { title: "Comparable quotations", body: "Vendor quotations sit side by side on the RFQ instead of in separate emails." },
      { title: "Receipts matched to orders", body: "Goods receipts are recorded against the purchase order they fulfil." },
      { title: "Stock visibility across sites", body: "Warehouses, valuation and stock counts are kept in one inventory record." },
    ],
    adoption: {
      standalone: "Run requests, procurement and inventory on their own, then connect estimating, site execution or cost control when you need them.",
      requires: CORE_REQUIREMENT,
    },
    integrations: [
      { target: "financial-control", body: "Purchase orders show against the project budget as committed cost." },
      { target: "site-execution", body: "Site teams raise requests and approve them from the mobile app." },
      { target: "ai", body: "Zed AI extracts vendor quotations so they can be compared, and forecasts material needs." },
      { target: "core", body: "Vendors, projects and approval rules come from Zed Core." },
    ],
    useCases: [
      { title: "Site material requests to delivery", body: "A foreman raises an MR on the mobile app; procurement approves, orders and receives it against the PO." },
      { title: "Moving stock between sites", body: "Use a transfer request to move surplus material to the site that needs it, with the movement recorded." },
      { title: "Competitive quotations", body: "Invite vendors to an RFQ through the vendor portal and compare their prices before ordering." },
    ],
    faqs: [
      { q: "Can we use Zed-SC without the other suites?", a: "Yes. Zed-SC runs on Zed Core, which every suite includes. Add Financial Control to see purchase orders as committed cost against the budget." },
      { q: "Which request types are included?", a: "Material requests (MR), transfer requests (TR), purchase requests (PR) and reserve requests (RR), plus request types you configure yourself." },
      { q: "How do vendors respond to RFQs?", a: "Invited vendors use the ZedOps vendor portal to submit quotations, view purchase orders and upload invoices." },
      { q: "How are returns handled?", a: "Material issued to site can be returned to stock, and goods can be returned to the vendor as a purchase return. Both are recorded in inventory." },
      { q: "Can site teams raise requests on mobile?", a: "Yes. Material, transfer, purchase and reserve requests and their approvals are available in the ZedOps mobile app." },
    ],
    screens: [],
    sceneId: "supply-chain",
    cta: { title: "Trace one request from site to stock.", body: "We will walk a real request through approval, RFQ, purchase order and goods receipt with your team." },
  },

  "site-execution": {
    id: "site-execution",
    code: "Zed-SE",
    name: "Site Execution",
    focus: "Visibility and accountability across every construction site",
    icon: HardHat,
    stage: "Execute",
    hero: {
      headline: "Every site, every day.",
      secondLine: "Visible and accountable.",
      intro:
        "Plan the work, log what happened each day, track who was on site and close inspections, incidents and snags against the same project record, from the office or the mobile app.",
    },
    audience: {
      departments: ["Site operations", "Project management", "QA/QC", "HSE", "Workforce administration"],
      roles: ["Project managers", "Site engineers", "Foremen", "QA/QC inspectors", "HSE officers"],
    },
    before: [
      "The programme lives in one file, site progress in another",
      "Daily reports written up at night from memory",
      "Attendance on paper sheets reconciled at month end",
      "Inspections, incidents and snags tracked in separate lists",
      "Tasks assigned in meetings and forgotten by Friday",
    ],
    after: [
      "Schedule, look-ahead and tasks on the project record",
      "Daily logs captured on site, with sign-off",
      "Time cards with geofenced site locations",
      "Inspections, incidents and snags with owners and status",
      "Tasks with owners, due dates and performance tracking",
    ],
    modules: [
      {
        name: "Planning & scheduling",
        summary: "The programme, connected to the work.",
        capabilities: ["Schedule activities and dependencies", "Gantt chart", "Look-ahead planning", "Schedule-risk signals from Zed AI"],
        moduleId: "planning-execution",
      },
      {
        name: "Daily intelligence",
        summary: "What happened on site today, on record.",
        capabilities: ["Daily logs: work, people, equipment, materials and conditions", "Attachments and sign-off", "Daily log dashboard", "Daily logs drafted with Zed AI"],
        moduleId: "daily-intelligence",
      },
      {
        name: "Workforce",
        summary: "Who was where, and when.",
        capabilities: ["Time cards with geofenced site locations", "Attendance and leave", "Workforce requests and approvals", "WPS and Mudad payroll files"],
        moduleId: "workforce-intelligence",
      },
      {
        name: "Safety & quality",
        summary: "Inspections and incidents that get closed.",
        capabilities: ["Inspections and observations from templates", "Incident management", "Safety triage and weekly safety briefs from Zed AI", "Inspection and incident PDF reports"],
        moduleId: "quality-safety-closeout",
      },
      {
        name: "Snag management",
        summary: "Snags to sign-off.",
        capabilities: ["Quick snag capture", "Walkthroughs", "Snag import", "Status and ownership through closeout"],
        moduleId: "punch-list",
      },
      {
        name: "Tasks",
        summary: "Clear owners for follow-up work.",
        capabilities: ["Task assignment with due dates", "Task dashboard", "Task performance analytics"],
        moduleId: "planning-execution",
      },
    ],
    workflow: {
      title: "Plan, record, inspect, close.",
      body: "Site work and its evidence stay on the same project record, so follow-ups do not get lost between teams.",
      steps: [
        { label: "Plan", title: "Plan the work.", body: "Build the schedule with dependencies and a look-ahead, and turn activities into tasks with owners." },
        { label: "Record", title: "Log the day.", body: "Capture work done, people, equipment, materials and conditions in the daily log, from the web or mobile." },
        { label: "Attend", title: "Know who was on site.", body: "Time cards check in against geofenced site locations, with attendance and leave in one place." },
        { label: "Inspect", title: "Inspect and report.", body: "Run inspections from templates, record incidents and let Zed AI triage safety reports." },
        { label: "Close", title: "Close it out.", body: "Capture snags on walkthroughs, assign them and track each one to sign-off." },
      ],
    },
    benefits: [
      { title: "One record of the site day", body: "Daily logs, attendance and inspections are kept together instead of in separate reports." },
      { title: "Clear ownership", body: "Tasks, inspections and snags each have an owner and a status." },
      { title: "Field-first", body: "Site teams capture logs, requests, snags and inspections on the mobile app." },
      { title: "Earlier warnings", body: "Zed AI flags schedule risk and triages safety reports for review." },
    ],
    adoption: {
      standalone: "Run scheduling, daily logs, workforce and quality on their own, then add procurement or cost control on the same projects.",
      requires: CORE_REQUIREMENT,
    },
    integrations: [
      { target: "supply-chain", body: "Raise material, transfer and reserve requests from site." },
      { target: "financial-control", body: "Payment requests and costs stay tied to the same project and cost codes." },
      { target: "ai", body: "Zed AI drafts daily logs, triages safety reports and sends scheduled briefs." },
      { target: "core", body: "People, roles and projects come from Zed Core." },
    ],
    useCases: [
      { title: "Daily reporting across several sites", body: "Each site files its daily log on mobile; the project manager reviews them on one dashboard." },
      { title: "Attendance for a large site workforce", body: "Crews check in on geofenced time cards, and payroll files are prepared for WPS and Mudad." },
      { title: "Handover snagging", body: "Walk the building, capture snags with photos, assign them and track each one to closure." },
    ],
    faqs: [
      { q: "Can we use Zed-SE without the other suites?", a: "Yes. Zed-SE runs on Zed Core, which every suite includes. Supply Chain and Financial Control can be added later on the same projects." },
      { q: "What can site teams do on the mobile app?", a: "Daily logs, material and transfer requests, approvals, tasks, time cards, snags, inspections, incidents and Zed AI chat." },
      { q: "Does it support GCC payroll requirements?", a: "Time cards and attendance feed payroll files for WPS and Mudad." },
      { q: "What does Zed AI do on site?", a: "It can draft daily logs, triage safety reports, flag schedule risk and send scheduled briefs. Everything it drafts is reviewed by a person." },
      { q: "What safety features are included?", a: "Incident management, safety triage by Zed AI and weekly safety briefs, alongside template-based inspections and observations." },
    ],
    screens: [
      {
        src: "/screenshots/schedule-and-planning.png",
        alt: "ZedOps schedule view with project activities on a Gantt chart",
        width: 1902,
        height: 976,
        caption: "Planning & scheduling",
      },
    ],
    sceneId: "daily-intelligence",
    cta: { title: "See a site day in Zed-SE.", body: "We will walk through scheduling, daily logs, time cards and snagging with your site team." },
  },

  "financial-control": {
    id: "financial-control",
    code: "Zed-FC",
    name: "Financial Control",
    focus: "Project cost visibility and financial accountability",
    icon: Landmark,
    stage: "Control",
    hero: {
      headline: "Cost control from the first estimate.",
      secondLine: "Not after the fact.",
      intro:
        "Start the budget from the estimate, see committed cost as purchase orders are raised, and track payment requests, invoices and revisions against cost codes through to closeout.",
    },
    audience: {
      departments: ["Finance", "Commercial", "Project controls", "Management"],
      roles: ["Commercial managers", "Cost controllers", "Finance managers", "Project directors"],
    },
    before: [
      "The budget is a spreadsheet copied from the tender",
      "Committed cost known only when invoices arrive",
      "Payment requests approved without the budget in view",
      "Client invoicing tracked separately from project cost",
      "Contract obligations buried in the contract PDF",
    ],
    after: [
      "Budgets by cost code, published from the estimate",
      "Purchase orders show as committed cost on the budget",
      "Payment requests and actuals recorded against budget lines",
      "Client invoices, vendor invoices and retention in one place",
      "A contract obligations register with owners",
    ],
    modules: [
      {
        name: "Budget",
        summary: "The baseline, by cost code.",
        capabilities: ["Budgets by cost code, from the estimate or entered directly", "Budget revisions with approval", "Multi-currency with exchange rates", "Budget alerts from Zed AI"],
        moduleId: "finance",
      },
      {
        name: "Commitment integration",
        summary: "See spend when it is committed, not when it is paid.",
        capabilities: ["Committed cost from purchase orders", "Actual cost and payment-request cost on budget lines", "Direct and indirect costs"],
        moduleId: "finance",
      },
      {
        name: "Contract",
        summary: "Know what the contract asks of you.",
        capabilities: ["Contract obligations register", "Obligations suggested by Zed AI from contract documents", "Owners and completion tracking"],
      },
      {
        name: "Invoice",
        summary: "Money in and money out, on the project.",
        capabilities: ["Client invoices", "Vendor invoices with review and allocation", "Payment requests", "Advance payments and retention release"],
        moduleId: "finance",
      },
    ],
    workflow: {
      title: "Control that runs the whole project.",
      body: "Cost is tracked from the estimate onward, so the budget is a live record rather than a month-end report.",
      steps: [
        { label: "Budget", title: "Set the baseline.", body: "Publish the approved estimate as the budget, or build it by cost code, with revisions approved on record." },
        { label: "Commit", title: "Commit against it.", body: "Purchase orders raised in Zed-SC appear on the budget as committed cost." },
        { label: "Request", title: "Approve payments in context.", body: "Payment requests are reviewed with the budget line they draw against." },
        { label: "Invoice", title: "Invoice and pay.", body: "Issue client invoices, review vendor invoices and release retention, all on the project." },
        { label: "Review", title: "Act on variance.", body: "Compare budget, committed and actual cost by cost code, with Zed AI budget alerts." },
      ],
    },
    benefits: [
      { title: "Earlier cost visibility", body: "Committed cost appears when the order is raised, not when the invoice lands." },
      { title: "One budget, one history", body: "Budget revisions are approved and recorded, so the baseline is never in question." },
      { title: "Payments in context", body: "Payment requests are approved with the relevant budget line in view." },
      { title: "Lifecycle, not month-end", body: "Financial control starts at the estimate and runs to closeout." },
    ],
    adoption: {
      standalone: "Run budgets, payment requests and invoicing on their own. Add Zed-PC to start budgets from the estimate and Zed-SC to see committed cost from purchase orders.",
      requires: CORE_REQUIREMENT,
    },
    integrations: [
      { target: "pre-construction", body: "Approved estimates publish to the budget." },
      { target: "supply-chain", body: "Purchase orders appear as committed cost; vendor invoices are reviewed against them." },
      { target: "ai", body: "Zed AI sends budget alerts and suggests contract obligations from documents." },
      { target: "core", body: "Cost codes, approvals and roles come from Zed Core." },
    ],
    useCases: [
      { title: "Budget from the awarded tender", body: "Publish the approved estimate to the budget and track every commitment against it." },
      { title: "Monthly cost review", body: "Compare budget, committed and actual cost by cost code before the commercial meeting." },
      { title: "Controlled payments", body: "Approve payment requests with the budget line they affect in view." },
    ],
    faqs: [
      { q: "Can we use Zed-FC without the other suites?", a: "Yes. Zed-FC runs on Zed Core, which every suite includes. Budgets can be built directly; Zed-PC adds publishing from the estimate and Zed-SC adds committed cost from purchase orders." },
      { q: "Where does committed cost come from?", a: "From purchase orders raised in Zed-SC, which are linked to budget lines." },
      { q: "Does it handle more than one currency?", a: "Yes. Costs can be recorded in different currencies and converted with an exchange-rate policy for reporting." },
      { q: "What does the contract area cover?", a: "A contract obligations register: obligations taken from your contract documents, with owners and completion tracking. Zed AI can suggest obligations for review." },
      { q: "How are budget changes controlled?", a: "Through budget revisions, which go through approval and keep a full history." },
    ],
    screens: [],
    sceneId: "finance",
    cta: { title: "See your cost picture in Zed-FC.", body: "We will walk through budget, commitments and payment requests on a project like yours." },
  },

  enterprise: {
    id: "enterprise",
    code: "Enterprise",
    name: "ZedOps Enterprise",
    focus: "Connected construction operations from estimation to financial control",
    icon: Building2,
    hero: {
      headline: "Estimate, procure, execute, control.",
      secondLine: "One connected platform.",
      intro:
        "All four ZedOps suites on one project record, with shared roles, approvals and Zed AI, so information entered once is used by every team that depends on it.",
    },
    audience: {
      departments: ["Leadership", "Operations", "Commercial", "Procurement", "Site", "Finance"],
      roles: ["Managing directors", "Operations directors", "Project directors", "Commercial and finance heads"],
    },
    before: [
      "A different tool, or spreadsheet, for every department",
      "The same project set up in five places",
      "Reports assembled by hand from each team",
      "Approvals happening outside any system",
      "No single view of a project's cost, progress and risk",
    ],
    after: [
      "Four suites on one project record",
      "Projects, people and vendors set up once in Zed Core",
      "Reports and AI briefs built from live project data",
      "Approval workflows and maker-checker controls across modules",
      "One view of estimate, commitments, progress and quality",
    ],
    modules: [
      { name: "Zed-PC Pre-Construction", href: "/products/pre-construction", summary: "From drawing to tender.", capabilities: ["Takeoff", "Estimation", "Proposal"] },
      { name: "Zed-SC Supply Chain", href: "/products/supply-chain", summary: "Connected procurement and material accountability.", capabilities: ["Requests: MR, TR, PR, RR", "Procurement", "Purchase orders and rate contracts", "Material management", "Inventory"] },
      { name: "Zed-SE Site Execution", href: "/products/site-execution", summary: "Visibility and accountability across every site.", capabilities: ["Planning & scheduling", "Daily intelligence", "Workforce", "Safety & quality", "Snag management", "Tasks"] },
      { name: "Zed-FC Financial Control", href: "/products/financial-control", summary: "Project cost visibility and financial accountability.", capabilities: ["Budget", "Commitment integration", "Contract obligations", "Invoicing and payment requests"] },
      { name: "Zed Core", summary: "The shared foundation.", capabilities: ["Directory", "Projects", "Roles & permissions", "Approvals", "Documents", "Reports & exports", "Settings"], moduleId: "core" },
      { name: "Zed AI", summary: "Intelligence on your own project data.", capabilities: ["Copilot chat within your permissions", "Scheduled briefs", "Drafting and writing assist", "Document and quotation extraction"], href: "/zed-ai" },
    ],
    workflow: {
      title: "One project, four suites.",
      body: "Each suite hands its work to the next on the same record, so nothing is re-keyed between departments.",
      steps: [
        { label: "Estimate", title: "Win the work.", body: "Zed-PC measures, prices and proposes. The approved estimate becomes the budget." },
        { label: "Procure", title: "Buy what the job needs.", body: "Zed-SC turns site requests into RFQs, purchase orders and receipts, committing cost against the budget." },
        { label: "Execute", title: "Deliver on site.", body: "Zed-SE schedules the work, records each site day and closes inspections and snags." },
        { label: "Control", title: "Stay in control.", body: "Zed-FC tracks budget, commitments, payment requests and invoices from the first estimate to closeout." },
        { label: "Insight", title: "See across it all.", body: "Zed AI and reports read across every suite, within each user's permissions." },
      ],
    },
    benefits: [
      { title: "Enter once, use everywhere", body: "Projects, vendors, people and cost codes are shared by every suite." },
      { title: "Governed by default", body: "Roles, permissions and approval workflows apply across modules, with an activity log of changes." },
      { title: "A dedicated database per customer", body: "Each organisation's data is kept in its own database." },
      { title: "Adopt at your pace", body: "Start with the suite that hurts most today and add the others on the same records." },
    ],
    adoption: {
      standalone: "Start with one suite, add more as teams are ready, or roll out the complete platform from day one.",
      requires: CORE_REQUIREMENT,
    },
    integrations: [
      { target: "pre-construction", body: "Estimates publish to budgets." },
      { target: "supply-chain", body: "Purchase orders commit cost; site requests feed procurement." },
      { target: "site-execution", body: "Daily logs, attendance and quality records sit on the same project." },
      { target: "financial-control", body: "Budget, committed and actual cost across the lifecycle." },
    ],
    useCases: [
      { title: "Replacing a patchwork of tools", body: "Bring estimating, procurement, site reporting and cost control onto one project record." },
      { title: "Phased roll-out", body: "Start with supply chain on live projects, then add site execution and financial control." },
      { title: "Portfolio visibility", body: "Leadership reviews progress, cost and risk across projects from one place, with AI briefs on schedule." },
    ],
    faqs: [
      { q: "Do we have to adopt all four suites at once?", a: "No. Every suite runs on Zed Core, so you can start with one and add the others later on the same project records." },
      { q: "How is our data separated from other customers?", a: "Each organisation runs on its own dedicated database. See the Security page for details." },
      { q: "How are permissions handled across suites?", a: "Roles and permissions are defined once and apply across every module, including what Zed AI can see and do." },
      { q: "Is there a mobile app?", a: "Yes. Site teams use the ZedOps mobile app for daily logs, requests, approvals, tasks, time cards, snags, inspections and incidents." },
      { q: "What does implementation look like?", a: "We work through it with your team: which suites to start with and how your projects and master data are set up. Talk to us about your organisation." },
    ],
    screens: [],
    sceneId: "projects",
    cta: { title: "Plan your ZedOps roll-out.", body: "Talk to us about which suites to start with and how the platform fits your organisation." },
  },
};

/** Shared foundation cards, shown on the hub and the home page. */
export const platformFoundation: readonly { id: "core" | "ai"; name: string; body: string; href: string; icon: LucideIcon }[] = [
  {
    id: "core",
    name: "Zed Core",
    body: "Directory, projects, roles and permissions, approvals, documents, reports and settings. The foundation every suite runs on.",
    href: "/platform/module/core",
    icon: Layers,
  },
  {
    id: "ai",
    name: "Zed AI",
    body: "Copilot chat, scheduled briefs, drafting and extraction on your own project data, within each user's permissions.",
    href: "/zed-ai",
    icon: Sparkles,
  },
];

/** Labels for integration targets that are not suites. */
const FOUNDATION_LABELS: Record<"core" | "ai", { code: string; name: string; href: string }> = {
  core: { code: "Zed Core", name: "Shared foundation", href: "/platform/module/core" },
  ai: { code: "Zed AI", name: "Intelligence", href: "/zed-ai" },
};

export function productHref(id: ProductPageId): string {
  return `/products/${id}`;
}

export function integrationLabel(target: IntegrationTarget): { code: string; name: string; href: string } {
  if (target === "core" || target === "ai") return FOUNDATION_LABELS[target];
  const suite = productSuites[target];
  return { code: suite.code, name: suite.name, href: productHref(target) };
}

export function getProductSuite(id: string): ProductSuite | undefined {
  return Object.prototype.hasOwnProperty.call(productSuites, id) ? productSuites[id as ProductPageId] : undefined;
}

/** Head copy for a product page, from the shared JSON. */
export function productSeo(id: ProductPageId): { title: string; description: string } {
  const page = routesConfig.pages.find((p) => p.id === id);
  if (!page) throw new Error(`productRoutes.json has no entry for ${id}`);
  return { title: page.title, description: page.description };
}

export const productsHubSeo = { title: routesConfig.hub.title, description: routesConfig.hub.description };

/**
 * Which suite a module detail page belongs to, for breadcrumbs and "Part of" chips.
 * Modules not listed here are part of Zed Core.
 */
export const moduleSuite: Record<string, SuiteId> = {
  estimation: "pre-construction",
  "supply-chain": "supply-chain",
  "planning-execution": "site-execution",
  "daily-intelligence": "site-execution",
  "workforce-intelligence": "site-execution",
  "quality-safety-closeout": "site-execution",
  "punch-list": "site-execution",
  finance: "financial-control",
};
