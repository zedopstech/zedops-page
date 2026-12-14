import { z } from "zod";

/**
 * Validation for the lead capture form (LeadCaptureForm). Messages are English source strings;
 * the form translates them with t() when it renders them.
 *
 * Progressive qualification: only name, business email and company are required. Everything
 * else is optional so a short campaign form stays short.
 */
export const leadCaptureSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120, "Please shorten your name."),
  email: z.string().trim().email("Please enter a valid email address.").max(200, "Please shorten your email address."),
  company: z.string().trim().min(2, "Please enter your company name.").max(160, "Please shorten your company name."),
  jobTitle: z.string().trim().max(120, "Please shorten your job title.").optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  phone: z
    .string()
    .trim()
    .max(40, "Please shorten your phone number.")
    .regex(/^[+()\d\s-]*$/, "Use digits, spaces and + ( ) - only.")
    .optional()
    .or(z.literal("")),
  productInterest: z.array(z.string()).max(6).default([]),
  requirement: z.string().trim().max(2000, "Please keep this under 2,000 characters.").optional().or(z.literal("")),
});

export type LeadCaptureValues = z.input<typeof leadCaptureSchema>;
export type LeadCaptureErrors = Partial<Record<keyof LeadCaptureValues, string>>;

/** Validate and return either the clean values or a field → message map. */
export function validateLeadCapture(values: LeadCaptureValues): { ok: true; data: z.output<typeof leadCaptureSchema> } | { ok: false; errors: LeadCaptureErrors } {
  const result = leadCaptureSchema.safeParse(values);
  if (result.success) return { ok: true, data: result.data };
  const errors: LeadCaptureErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof LeadCaptureValues | undefined;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}

const FREE_MAIL = /@(gmail|googlemail|yahoo|hotmail|outlook|live|icloud|aol|proton|protonmail|gmx|mail|yandex)\./i;

/** A gentle hint, never a block: some contractors genuinely use personal addresses. */
export function isFreeMailDomain(email: string): boolean {
  return FREE_MAIL.test(email);
}
