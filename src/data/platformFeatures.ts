/** Product capability groups for marketing  -  mirrors the live ZedOps app. */

export interface PlatformFeatureItem {
  /** Feature name  -  used as the title in UI */
  name: string;
  /** One line under the title  -  value prop / hook */
  summary: string;
  /** Short elaboration (1–3 sentences) for platform & module pages */
  detail: string;
}

export interface PlatformFeatureSection {
  id: string;
  title: string;
  items: PlatformFeatureItem[];
}

export const platformFeatureSections: PlatformFeatureSection[] = [
  {
    id: "platform-access",
    title: "Platform & access",
    items: [
      {
        name: "Multi-tenant app",
        summary: "Separate workspaces per organisation with clear routing between them.",
        detail:
          "Each customer runs in its own tenant context so data and configuration stay isolated. Users land on the right app URL after sign-in, with behaviour aligned to how your organisation provisions tenants versus a shared login domain.",
      },
      {
        name: "Authentication",
        summary: "Secure sign-in, sessions, and optional token-based access.",
        detail:
          "Standard login flows protect access to the product, with session handling suited to browser use. Where your setup supports it, token-based login can integrate with your identity approach without weakening the same security expectations as the rest of the app.",
      },
      {
        name: "Roles & permissions",
        summary: "What users see and do is driven by role  -  including AI and menus.",
        detail:
          "Permissions are enforced across navigation, data, and in-product tools such as Zed AI. A user only gets menus, records, and copilot answers that match their role flags, so field, office, and leadership views stay appropriate.",
      },
      {
        name: "Two-factor authentication & session policy",
        summary: "Extra sign-in protection and control over how long sessions last.",
        detail:
          "Turn on two-factor sign-in and set a session policy for the organisation. Users can review their active sessions, and administrators decide how long a session stays valid.",
      },
    ],
  },
  {
    id: "core",
    title: "Core",
    items: [
      {
        name: "Directory",
        summary: "Single place for people and contacts tied to your organisation.",
        detail:
          "The directory holds employees and contacts so project teams, approvals, and notifications resolve to real people. Keeping it current reduces friction when assigning work, recording who did what, and reaching the right person on a job.",
      },
      {
        name: "Roles & permissions (people module)",
        summary: "Assign application roles to people  -  aligned with how access is granted.",
        detail:
          "Beyond high-level tenant security, this area links individuals to the roles that unlock specific modules and actions. Administrators can align job functions in the field and office with what each person is allowed to change in ZedOps.",
      },
      {
        name: "workforce management",
        summary: "Capture and review hours for payroll and job costing inputs.",
        detail:
          "Workers and supervisors record time in a structured way so hours can be reviewed, adjusted where policy allows, and fed into downstream processes. Templates in settings help standardise how time is presented on exports and documents.",
      },
      {
        name: "Library hub",
        summary: "Shared reference data for estimating and operations  -  one structured library.",
        detail:
          "Central tabs cover management, engineering, materials, labour, productivity, overhead, tools, and equipment so estimators and PMs pull from the same numbers and definitions. That reduces duplicate spreadsheets and keeps project assumptions aligned with how the organisation prices and plans work.",
      },
      {
        name: "Leave & time cards",
        summary: "Time cards, leave requests and leave balances in one workforce record.",
        detail:
          "Employees submit time cards and leave requests, managers approve them, and balances update automatically. Time-card settings and location access keep attendance rules consistent across sites.",
      },
      {
        name: "Payroll files for the GCC",
        summary: "Mudad and WPS settings for UAE payroll.",
        detail:
          "Configure WPS and Mudad payroll settings alongside employee ID, department and KYC details, so the workforce record carries what GCC payroll processing needs.",
      },
    ],
  },
  {
    id: "projects",
    title: "Projects",
    items: [
      {
        name: "All projects / manage project",
        summary: "Browse every job or open one project for day-to-day execution.",
        detail:
          "The project list gives portfolio visibility; drilling into a project exposes the modules your role allows  -  equipment, materials, logs, surveys, and more. Context follows the selected project so users are not constantly re-selecting which site they are working on.",
      },
      {
        name: "Project analytics",
        summary: "Charts and views that summarise how a single project is performing.",
        detail:
          "Where enabled, analytics surfaces trends from tasks, costs, or activity so PMs and leadership spot drift early. It complements raw lists by answering high-level questions without exporting everything to a separate BI tool.",
      },
      {
        name: "Project equipment",
        summary: "Track what equipment is on site, how long it runs, and what it cost.",
        detail:
          "Record deliveries, utilisation, hours, and notes against the project so equipment spend and logistics stay visible. That supports dispute resolution, internal chargebacks, and planning the next phase without relying on disconnected spreadsheets.",
      },
      {
        name: "Project materials",
        summary: "Follow materials from delivery through use, with warehouse links where configured.",
        detail:
          "Tie physical goods to the job with quantities, locations, and notes so site and office agree on what arrived and what was consumed. Links into warehouse or inventory views help reconcile stock with what the project actually used.",
      },
      {
        name: "Issues & concerns",
        summary: "Log problems, owners, and status until they are closed.",
        detail:
          "Raise issues with clear follow-up actions and tracking so nothing disappears in email. The project retains a history of what was raised, by whom, and how it was resolved  -  useful for audits and handover.",
      },
      {
        name: "Surveys",
        summary: "Deploy structured forms on a project and collect answers over time.",
        detail:
          "Assign templates so teams complete the same checklist or questionnaire on each visit or milestone. Updates roll forward on the project record, giving a consistent view of quality, readiness, or client sign-off criteria.",
      },
      {
        name: "Work logs",
        summary: "Structured work log entries connected to real project activity.",
        detail:
          "Capture what happened on site or in the office in a format that rolls up to reporting and compliance. When paired with Zed AI writing assist, teams can tighten wording without losing the underlying facts tied to the project.",
      },
    ],
  },
  {
    id: "estimation",
    title: "Estimation & Proposals",
    items: [
      {
        name: "Smart BOQ mapping",
        summary: "Import client BOQs and map lines to the organisation library.",
        detail:
          "Bring tender BOQs into ZedOps, align items to approved rates and cost codes, and flag anything that still needs a human decision. Mappings carry forward so the next bid starts closer to done.",
      },
      {
        name: "Productivity-based estimation",
        summary: "Labour and duration from norms — not a guessed lump sum.",
        detail:
          "Apply library productivity, crew mix, and output rates so hours follow quantities. Estimators stay consistent with how the company prices work, and commercial can see what sits behind the total.",
      },
      {
        name: "Cost management",
        summary: "Material, labour, equipment, overheads, and markups in one estimate.",
        detail:
          "Split cost the way you report it, apply markups by package or type, and watch live totals as the BOQ changes. Cost codes stay aligned with finance so the bid is not a second chart of accounts.",
      },
      {
        name: "Commercial proposal builder",
        summary: "Turn the estimate into a client-ready proposal.",
        detail:
          "Scope, exclusions, assumptions, and branded output come from the same numbers. Export a PDF for submission without rebuilding the commercial story in Word.",
      },
      {
        name: "Workflow & approvals",
        summary: "Review and sign-off before a bid leaves the building.",
        detail:
          "Move estimates from draft to approved with role-aware steps. Status and history stay visible so commercial and leadership know what is safe to issue.",
      },
      {
        name: "Revision management",
        summary: "Version every bid round without losing the trail.",
        detail:
          "Compare revisions, lock approved versions, and explain what changed in client meetings. The estimate remains a controlled record, not a folder of conflicting files.",
      },
      {
        name: "Drawing takeoff",
        summary: "Register drawings, measure quantities and push them to the estimate.",
        detail:
          "A takeoff workspace tied to a drawing register produces a takeoff report, and the quantities push straight into the estimate so measurement and pricing stay in one chain.",
      },
      {
        name: "BOQ bulk import & publish to budget",
        summary: "Import a BOQ in bulk and publish the approved estimate as the project budget.",
        detail:
          "Bring an existing BOQ in from a spreadsheet, route the estimate through approval, then publish it to become the project budget. A later re-baseline records a budget revision instead of overwriting history.",
      },
    ],
  },
  {
    id: "planning-execution",
    title: "Planning & Scheduling",
    items: [
      {
        name: "Schedule",
        summary: "Plan phases, milestones, and dependencies in one timeline.",
        detail:
          "Visualise how work sequences across trades and calendar constraints so delays are visible before they hit the critical path. The schedule becomes the reference for tasks, reporting, and conversations with owners and subs.",
      },
      {
        name: "Tasks",
        summary: "Assign work, track status, and export or hand off where supported.",
        detail:
          "A task dashboard and lists connect people to concrete deliverables with owners and due dates. Workflow hooks and exports (where present) let teams push status into adjacent processes without duplicating the same task in three tools.",
      },
      {
        name: "Gantt chart, lookahead & dependencies",
        summary: "See the programme as a Gantt, plan the next weeks, and link activities.",
        detail:
          "Activity dependencies drive the Gantt chart, and a lookahead view shows what is due in the coming weeks. Activity detail pages keep progress, tasks and notes attached to each line of the programme.",
      },
    ],
  },
  {
    id: "daily-intelligence",
    title: "Daily Execution Intelligence",
    items: [
      {
        name: "General details",
        summary: "Weather, location, shift, and site condition in one header.",
        detail:
          "Every daily log starts with the facts that frame the day — area, weather, shift, and photos — so office and site share the same context before they read the work.",
      },
      {
        name: "Work log",
        summary: "Activities, quantities, and progress against the plan.",
        detail:
          "Supervisors record what was done, how far it got, and what still needs attention. Entries roll up to the project record instead of sitting in notebooks or WhatsApp.",
      },
      {
        name: "People on site",
        summary: "Headcount, trades, hours, and visitors for the day.",
        detail:
          "Capture who was on site and for how long so labour, safety, and payroll all start from the same attendance picture.",
      },
      {
        name: "Materials & equipment",
        summary: "Delivered, consumed, hours used, and downtime — same log.",
        detail:
          "Tie daily consumption and plant usage to the job so inventory, cost, and the next day’s plan are not reconstructed after the fact.",
      },
      {
        name: "Issues, inspections & incidents",
        summary: "Raise, assign, and close from the same daily record.",
        detail:
          "Problems, surveys, inspections, and safety events stay linked to the day they happened, with owners and photos, so nothing disappears between site and office.",
      },
      {
        name: "Sign-off & sync",
        summary: "Supervisor signature, then instant office visibility.",
        detail:
          "Digital sign-off locks the log with a timestamp. Real-time sync means PMs and commercial see today’s site reality without waiting for a weekly report.",
      },
    ],
  },
  {
    id: "quality-safety-closeout",
    title: "Quality, safety, and closeout",
    items: [
      {
        name: "Inspections & observations",
        summary: "Run inspections from templates; link to daily logs and corrective actions.",
        detail:
          "Start from standard forms so every walk captures the same criteria, then attach photos, notes, and tasks when something fails. Linkage to daily logs helps tell a single story for regulators, owners, and internal QA.",
      },
      {
        name: "Inspection templates (settings)",
        summary: "Design reusable inspection forms for consistent field use.",
        detail:
          "Administrators define sections, required fields, and scoring so supers are not improvising checklists on paper. Updates to a template propagate to new inspections while preserving history on completed ones.",
      },
      {
        name: "Punch list (snags)",
        summary: "Track defects from walkthrough to sign-off.",
        detail:
          "Create, assign, and close punch items with photos and comments so closeout is measurable. Everyone sees what is still open before turnover, which reduces last-minute arguments and rework loops.",
      },
      {
        name: "Incidents",
        summary: "Document safety and other incidents with follow-up and reporting.",
        detail:
          "Capture what happened, when, and who was involved so the organisation can investigate and comply with internal and external reporting rules. Structured records beat ad-hoc emails when insurance or authorities ask for a timeline.",
      },
    ],
  },
  {
    id: "information-management",
    title: "Information management",
    items: [
      {
        name: "Documents",
        summary: "Folders and files organised per project  -  your controlled repository.",
        detail:
          "Store contracts, submittals, photos, and correspondence where the whole team can find them with permission checks. Version discipline and folder structure reduce “which PDF is final?” confusion during disputes or audits.",
      },
      {
        name: "Daily logs",
        summary: "Top-bar access to the daily log with a project picker when none is active.",
        detail:
          "Field teams open the log quickly from anywhere in the app; if no project is selected, the flow prompts for one first. That keeps entries attributed to the right job and feeds reporting, AI context, and owner updates from a single source.",
      },
      {
        name: "Document search",
        summary: "Find documents by meaning, not only by file name.",
        detail:
          "Uploaded documents are read (including scanned pages) and indexed so you can search by what a document says. Recent, starred, shared and trash views keep everyday files easy to reach.",
      },
    ],
  },
  {
    id: "finance",
    title: "Finance",
    items: [
      {
        name: "Budget",
        summary: "Project budgets anchored to cost codes from settings.",
        detail:
          "Structure budgets the same way the organisation posts costs so variance analysis is honest. PMs and controllers compare committed, actual, and forecast numbers without reconciling two different code lists.",
      },
      {
        name: "Budget revisions",
        summary: "Controlled changes and versions when the baseline moves.",
        detail:
          "Route budget updates through the approvals your process requires and retain a history of what changed and why. That supports owner change discussions and internal governance without losing the original baseline.",
      },
      {
        name: "Direct cost / indirect cost",
        summary: "Classify and monitor cost types consistently.",
        detail:
          "Separate job-chargeable spend from overhead-style costs so margin and job reports are not mixed. Clean classification feeds payment applications, management reports, and integration exports.",
      },
      {
        name: "Payment requests",
        summary: "Request, review, and track payments against contract and progress.",
        detail:
          "Bundle the documentation needed for each pay application so approvers see quantities, retention, and prior payments in one place. Status visibility reduces “where is my cheque?” calls between GC, owner, and finance.",
      },
      {
        name: "Advance payments & client invoices",
        summary: "Track money paid out in advance and invoices raised to the client.",
        detail:
          "Advance payments and client invoices sit beside payment requests, so commitments, billing and cash position come from the same project record.",
      },
      {
        name: "Multi-currency & exchange rates",
        summary: "Work in several currencies with an exchange-rate policy.",
        detail:
          "Record costs in the currency they were incurred in. An exchange-rate policy converts them for reporting, and stale-rate warnings prompt you to refresh rates before they distort a figure.",
      },
      {
        name: "Vendor retention",
        summary: "Request, approve and release retention held back from vendors.",
        detail:
          "Retention releases go through a request and a second-person approval, and the retention balance shows on the purchase order so nothing is released twice.",
      },
      {
        name: "Budget anomaly detection",
        summary: "Flag budget lines that move out of pattern.",
        detail:
          "A built-in model highlights budget lines whose cost behaviour looks unusual, so a reviewer can look at them before they become a month-end surprise.",
      },
    ],
  },
  {
    id: "supply-chain",
    title: "Material management",
    items: [
      {
        name: "Workflows",
        summary: "Configurable steps for how operational work moves through your org.",
        detail:
          "Model approvals, handoffs, and notifications so purchase, transfer, and material processes follow your rules every time. Workflows reduce one-off email chains and make it obvious who must act next.",
      },
      {
        name: "Procurements",
        summary: "Pipeline view of sourcing events and related activities.",
        detail:
          "See what is being bid, awarded, or executed across vendors in one place. That helps procurement and PM teams prioritise bottlenecks before they delay the job.",
      },
      {
        name: "Purchase orders",
        summary: "Create, issue, and manage POs tied to projects and vendors.",
        detail:
          "Formalise commitments with line items, quantities, and terms so receiving and invoicing reconcile cleanly. PO history supports audit trails and dispute resolution when deliveries do not match what was ordered.",
      },
      {
        name: "Inventory",
        summary: "Stock levels, warehouses, and movements  -  including bulk tools where enabled.",
        detail:
          "Know what sits in which warehouse and how it moves between sites. Bulk uploads speed initial stock loads while day-to-day transactions keep on-hand balances trustworthy for planning and billing.",
      },
      {
        name: "Material tracking",
        summary: "Goods receipt, delivery notes, returns, and a full activity trail.",
        detail:
          "Follow material from order through site receipt and any returns so quantities on the job match finance and the subs’ records. The trail answers “what happened to this shipment?” without digging through three inboxes.",
      },
      {
        name: "Physical verification",
        summary: "Stock counts and verification tied into material tracking.",
        detail:
          "Schedule and record counts so system quantities match what is on the shelf or site. Discrepancies drive adjustments with accountability, which protects margins and reduces write-offs.",
      },
      {
        name: "Material master",
        summary: "Central catalogue of materials and categories for the whole organisation.",
        detail:
          "Standardise descriptions, units, and codes so every project and PO speaks the same language. A clean master reduces duplicate SKUs and wrong-unit errors that otherwise slip into estimates and orders.",
      },
      {
        name: "Correspondence / request dashboard",
        summary: "One screen for in-flight material, transfer, purchase, and other requests.",
        detail:
          "Procurement and site teams see what is waiting on approval, delivery, or vendor response. Central visibility stops requests from stalling because nobody knew they were assigned.",
      },
      {
        name: "Material / transfer / purchase / reserve requests",
        summary: "Request lifecycles tailored to each request type.",
        detail:
          "Each path carries the fields and approvals that match how your company buys, moves, or reserves stock. Typed requests feed reporting so you can see volume and cycle time by category.",
      },
      {
        name: "Rate contracts",
        summary: "Agree rates once and apply them per purchase-order line.",
        detail:
          "A rate contract can be created from the awarded RFQ and then referenced on individual purchase-order lines, so agreed pricing is applied consistently.",
      },
      {
        name: "Goods receipts, delivery notes & returns",
        summary: "Record what arrived, what was issued, and what went back.",
        detail:
          "Goods receipts (with additional costs), delivery notes, issue returns and purchase returns update stock as they are posted, giving a complete trail from purchase to site.",
      },
      {
        name: "Inventory valuation",
        summary: "Valuation ledger with revaluation and write-downs.",
        detail:
          "Stock is valued from a ledger that supports revaluation, net-realisable-value write-downs, standard-cost variances and costing-policy overrides, with diagnostics to check ledger integrity.",
      },
      {
        name: "Vendor portal",
        summary: "A separate login for vendors to quote, deliver and invoice.",
        detail:
          "Vendors receive RFQ invitations and enter quotes, see purchase orders, upload invoices and send advance shipping notices, without needing access to the rest of your workspace.",
      },
    ],
  },
  {
    id: "reporting-exports",
    title: "Reporting & exports",
    items: [
      {
        name: "PDF / document reports",
        summary: "Print-ready outputs for inspections, POs, incidents, materials, and more.",
        detail:
          "Generate consistent PDFs from live data so what leaves the building matches what is in ZedOps. Coverage spans projects, quality, safety, material management, and request types so teams spend less time reformatting Word templates.",
      },
      {
        name: "Bulk export",
        summary: "Pull structured data out for analysis where routes exist.",
        detail:
          "When implemented for a given object type, exports let finance and BI teams work in spreadsheets or downstream systems without manual copy-paste. Exports respect the same permission boundaries as the interactive app.",
      },
      {
        name: "Scheduled AI briefs",
        summary: "Recurring summaries delivered to the people who need them.",
        detail:
          "Build a brief once, choose who receives it and when, and Zed AI assembles it from the current project record with charts, ready to review.",
      },
      {
        name: "Reports across modules",
        summary: "Sixteen report types from budgets to time cards.",
        detail:
          "Ready-made reports cover budgets, daily logs, direct and indirect costs, incidents, inspections, leave, requests, purchase orders, payment requests, snags, tasks and time cards.",
      },
    ],
  },
  {
    id: "settings",
    title: "Settings & configuration",
    items: [
      {
        name: "Profile / company",
        summary: "Organisation and contact details that appear across the product.",
        detail:
          "Keep legal name, addresses, and branding inputs accurate so documents and correspondence look professional. Central profile data avoids mismatches between invoices, letters, and portal experiences.",
      },
      {
        name: "Notifications",
        summary: "Who gets alerted when records are created or updated.",
        detail:
          "Define rules so the right roles learn about new RFIs, approvals, or safety events without spamming the whole company. Tuning notifications improves response time while protecting inboxes.",
      },
      {
        name: "UOM, tax, cost codes",
        summary: "Units of measure, tax rates, and budget cost code setup.",
        detail:
          "Foundational master data ensures quantities, VAT, and cost rollups calculate the same way in every module. Getting this right upfront prevents painful clean-up after go-live.",
      },
      {
        name: "Request / PO / warehouse / library / material-tracking config",
        summary: "Prefixes, numbering, and behaviour for operational modules.",
        detail:
          "Control how identifiers are generated and which optional behaviours are on for each area. Consistent prefixes make support and auditing easier when tracing a PO or warehouse transfer across the system.",
      },
      {
        name: "Direct cost / budget ID config",
        summary: "Identifiers that align cost posting with your chart of accounts logic.",
        detail:
          "Map system fields to how finance expects to see costs land so integrations and internal reports reconcile. Misconfiguration here usually shows up as mysterious variances  -  this screen is where you prevent that.",
      },
      {
        name: "Templates",
        summary: "Document layouts for bills, logs, estimates, invoices, and more.",
        detail:
          "Per product configuration, templates standardise what customers and regulators see on paper. Updating a template refreshes future documents while leaving signed historical PDFs untouched.",
      },
      {
        name: "Survey templates",
        summary: "Reusable forms for project surveys and inspections-style data capture.",
        detail:
          "Design once, deploy on many jobs so field teams always answer the same questions. Template versioning helps when standards change mid-programme.",
      },
      {
        name: "Module toggles",
        summary: "Turn major areas like directory or material master on or off for the tenant.",
        detail:
          "Match the navigation to what your contract and rollout include so users are not clicking into empty modules. Toggles support phased deployments and simpler training for smaller teams.",
      },
    ],
  },
  {
    id: "workforce-intelligence",
    title: "Workforce Intelligence",
    items: [
      { name: "People directory", summary: "Keep employee, role, and team details together.", detail: "Use one people record for team details, roles, skills, and the project work they support." },
      { name: "Attendance & leave", summary: "Record who is available and where they are working.", detail: "Review attendance and leave in the context of the people and projects they affect." },
      { name: "Requests & approvals", summary: "Give people a clear path for routine requests.", detail: "Keep leave, equipment, and other requests visible from submission to decision." },
      { name: "Task ownership", summary: "Connect assignments to the people doing the work.", detail: "See responsibility, due dates, and progress alongside the project task." },
      { name: "Field visibility", summary: "Help site and office work from the same people context.", detail: "Keep team information and daily activity available where work is coordinated." },
      { name: "Workforce reporting", summary: "Understand attendance and assignments over time.", detail: "Bring people records and work activity together for clearer review." },
    ],
  },
  {
    id: "punch-list",
    title: "Punch List Management",
    items: [
      { name: "Capture punch items", summary: "Record the location, detail, and evidence for each issue.", detail: "Give every item a clear description and photos so the next person knows what needs to change." },
      { name: "Assign responsibility", summary: "Put each item with the right team or contractor.", detail: "Keep ownership and due dates visible as closeout work moves forward." },
      { name: "Track resolution", summary: "Follow status and discussion in one place.", detail: "Keep updates with the issue instead of spreading them across calls and messages." },
      { name: "Verify completion", summary: "Review the fix before an item is closed.", detail: "Attach completion evidence and confirm the work meets the expected standard." },
      { name: "Closeout record", summary: "Carry a reliable issue history into handover.", detail: "See what was raised, who resolved it, and when it was accepted." },
      { name: "Punch reporting", summary: "Review open and closed work by area or owner.", detail: "Use the punch record to focus the next walk-through and closeout meeting." },
    ],
  },
];

/** How many feature bullets to show before “View more” (sections with more items expand). */
export const PLATFORM_FEATURE_PREVIEW_COUNT = 4;

export function getPlatformSectionById(id: string): PlatformFeatureSection | undefined {
  return platformFeatureSections.find((s) => s.id === id);
}

export function getModuleNavContext(id: string): {
  section: PlatformFeatureSection;
  index: number;
  prev: PlatformFeatureSection | null;
  next: PlatformFeatureSection | null;
} | null {
  const index = platformFeatureSections.findIndex((s) => s.id === id);
  if (index < 0) return null;
  const section = platformFeatureSections[index];
  return {
    section,
    index,
    prev: index > 0 ? platformFeatureSections[index - 1]! : null,
    next: index < platformFeatureSections.length - 1 ? platformFeatureSections[index + 1]! : null,
  };
}
