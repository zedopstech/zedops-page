import { SAMPLE_METRICS, SAMPLE_TESTIMONIALS } from "@/data/customerProof.samples";

/**
 * Customer proof for the homepage: headline metrics and testimonials.
 *
 * Every entry published on the live site must be real and approved: a metric needs a source and an
 * "as of" date, a testimonial needs the person's written permission to be quoted. The design
 * placeholders live in customerProof.samples.ts, render only in dev and sample previews with a
 * visible "Sample" badge, and never reach a production build, so a section with no real entries yet
 * is simply not shown on zedops.com.
 *
 * To go live: add the real entries to METRICS / TESTIMONIALS below, then delete the samples file.
 */

export type ProofCountry = "UAE" | "Saudi Arabia";

export interface ProofMetric {
  id: string;
  /** As displayed, unit included: "120+", "38%", "2.5 days". */
  value: string;
  label: string;
  detail: string;
  /** Platform usage (projects, users, drawings) or a customer outcome. */
  kind: "usage" | "outcome";
  /** Where the number comes from, e.g. "Production data" or "3-month pilot, MEP subcontractor, Dubai". */
  source?: string;
  /** When the number was taken, e.g. "Dec 2026". Shown next to usage numbers, which go stale. */
  asOf?: string;
  /** Placeholder from customerProof.samples.ts; shows a "Sample" badge. */
  sample?: true;
}

interface TestimonialContent {
  id: string;
  quote: string;
  company: string;
  /** Imported logo URL, shown only with the company's permission. */
  logo?: string;
  featured?: boolean;
}

interface PublishedTestimonial extends TestimonialContent {
  /** Omitted for an anonymous quote, which is then attributed by role and company type only. */
  name?: string;
  role: string;
  sector: "MEP" | "EPC";
  city: string;
  country: ProofCountry;
  sample?: false;
}

export type Testimonial = PublishedTestimonial | (TestimonialContent & { sample: true });

/**
 * Samples show on the dev server and in a preview built with `vite build --mode samples`. Both are
 * compile-time constants, so a production build folds this to false and drops the sample module.
 */
export const SHOW_SAMPLE_PROOF = import.meta.env.DEV || import.meta.env.MODE === "samples";

/** Real, approved metrics: platform usage with an "as of" date, outcomes with a source. */
const METRICS: ProofMetric[] = [];

/** Real testimonials, each with the person's written permission to be quoted. */
const TESTIMONIALS: PublishedTestimonial[] = [];

export const proofMetrics: ProofMetric[] = SHOW_SAMPLE_PROOF ? [...METRICS, ...SAMPLE_METRICS] : METRICS;
export const testimonials: Testimonial[] = SHOW_SAMPLE_PROOF ? [...TESTIMONIALS, ...SAMPLE_TESTIMONIALS] : TESTIMONIALS;
