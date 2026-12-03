import type { ProofMetric, Testimonial } from "@/data/customerProof";

/**
 * Client logos awaiting permission, referenced by path rather than imported: Vite copies every imported
 * image into the build even when the code using it is dropped, and these must never be uploaded.
 * The dev server serves them from src/; a `--mode samples` preview build shows no logos.
 */
const draftLogo = (id: string) => `/src/assets/customers/${id}.png`;

/**
 * Preview metrics and proposed testimonial wording awaiting each company’s approval.
 * Imported only behind SHOW_SAMPLE_PROOF, which is false in a production build, so this module is
 * dropped from the production bundle entirely. Delete it once real entries are in customerProof.ts.
 */
export const SAMPLE_METRICS: ProofMetric[] = [
  { id: "projects", kind: "usage", value: "120+", label: "Projects run on ZedOps", detail: "MEP and EPC jobs across the UAE and Saudi Arabia", asOf: "Dec 2026", sample: true },
  { id: "daily-logs", kind: "usage", value: "25,000+", label: "Daily site logs submitted", detail: "Progress, crews and weather recorded from site every day", asOf: "Dec 2026", sample: true },
  { id: "labour-hours", kind: "usage", value: "1.2M", label: "Labour hours on time cards", detail: "Booked against projects and cost codes", asOf: "Dec 2026", sample: true },
  { id: "snag-close-time", kind: "outcome", value: "3 days", label: "Average time to close a snag", detail: "Down from 9 days, with photo evidence on every item", sample: true },
  { id: "reinspections", kind: "outcome", value: "27%", label: "Fewer failed re-inspections", detail: "Inspection comments reach the crew doing the correction", sample: true },
  { id: "labour-cost", kind: "outcome", value: "Daily", label: "Labour cost by activity", detail: "Instead of waiting for the month-end payroll report", sample: true },
];

export const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    id: "mep-works-uae",
    company: "MEP Works UAE",
    logo: draftLogo("mep-works-uae"),
    quote: "Before we close a ceiling, we need the ductwork, pipework and cable trays to be ready. Seeing each trade’s daily progress by floor helps us decide which crew needs access next.",
    featured: true,
    sample: true,
  },
  {
    id: "powercraft-mep",
    company: "PowerCraft MEP",
    logo: draftLogo("powercraft-mep"),
    quote: "A cable delivery and the hours spent pulling it belong to the same job. Bringing the material and labour costs together in ZedOps lets us check that package against its budget while the work is under way.",
    sample: true,
  },
  {
    id: "hmep",
    company: "HMEP",
    logo: draftLogo("hmep"),
    quote: "When the consultant asks whether a riser is ready to close, we need the inspection record as well as the site report. With both in ZedOps, we can see what was checked and which items still need a response.",
    sample: true,
  },
  {
    id: "trinity-mep-contracting",
    company: "Trinity MEP Contracting LLC",
    logo: draftLogo("trinity-mep-contracting"),
    quote: "We plan tomorrow’s crews around the work fronts that are actually ready. A floor-by-floor progress update gives our supervisors a common starting point when they assign electricians, fitters and helpers.",
    sample: true,
  },
  {
    id: "malik-adeel-technical-works",
    company: "Malik Adeel Technical Works LLC",
    logo: draftLogo("malik-adeel-technical-works"),
    quote: "A time card is more useful when it tells us where the hours went. Booking a crew’s hours against the floor and activity lets us review labour costs even when the crew moves between jobs in one shift.",
    sample: true,
  },
  {
    id: "synchro-electromechanical",
    company: "Synchro Electromechanical Contracting Est.",
    logo: draftLogo("synchro-electromechanical"),
    quote: "An inspection comment has to reach the crew doing the correction. Keeping the comment with the site record gives the foreman the location and gives QA/QC a place to check the follow-up before requesting another inspection.",
    sample: true,
  },
  {
    id: "prime-electrical-contracting",
    company: "Prime Electrical Contracting Co. LLC",
    logo: draftLogo("prime-electrical-contracting"),
    quote: "On a feeder installation, we want to trace the cable and containment back to the work package. Tracking materials against the electrical cost code gives us a clear answer when the quantity surveyor asks what was charged to that run.",
    sample: true,
  },
  {
    id: "dynamo-electromechanical",
    company: "Dynamo Electromechanical LLC",
    logo: draftLogo("dynamo-electromechanical"),
    quote: "A delivery note tells us what arrived. The daily log tells us where it was installed and which quality checks are still open. Reviewing those records by project makes our site handovers clearer.",
    sample: true,
  },
  {
    id: "nascon-engineering",
    company: "Nascon Engineering",
    logo: draftLogo("nascon-engineering"),
    quote: "Installed work and inspected work can be at different stages. Reviewing execution, inspection status and cost together helps our engineers explain the difference when the commercial team prepares its progress report.",
    sample: true,
  },
  {
    id: "hamdan-engineering-services",
    company: "Hamdan Engineering Services",
    logo: draftLogo("hamdan-engineering-services"),
    quote: "Equipment can be ordered, delivered and still be waiting for installation. Seeing those stages alongside the committed cost helps us distinguish a purchasing issue from a site delay during the budget review.",
    sample: true,
  },
  {
    id: "mepteq-electromechanical",
    company: "MEPTEQ Electromechanical Works LLC",
    logo: draftLogo("mepteq-electromechanical"),
    quote: "Before committing to a handover date, we check the crews still needed and the materials still to be issued. Reviewing both against the remaining installation work gives our delivery meeting a practical starting point.",
    sample: true,
  },
];
