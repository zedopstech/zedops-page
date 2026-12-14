import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { LocalA } from "@/components/LocalLink";
import { CheckCircle2 } from "lucide-react";
import { t } from "@/i18n";
import { FormError, Honeypot, SubmitButton, useLeadForm } from "@/components/forms/useLeadForm";
import { isFreeMailDomain, validateLeadCapture, type LeadCaptureErrors, type LeadCaptureValues } from "@/lib/leadSchema";
import type { LeadForm } from "@/lib/leads";
import { LEAD_COUNTRIES } from "@/data/leadOptions";
import { productSuites } from "@/data/productSuites";
import type { ProductPageId } from "@/types/productSuite";

const FIELD =
  "mt-1.5 h-11 w-full rounded-md border bg-white px-3.5 text-[15px] text-brand-navy placeholder:text-[#677388] outline-none transition-colors focus:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-navy/15";

const SUITE_CHOICES: readonly ProductPageId[] = ["pre-construction", "supply-chain", "site-execution", "financial-control", "enterprise"];

export interface LeadCaptureResult {
  name: string;
  email: string;
  company: string;
  productInterest: string[];
}

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[13.5px] font-medium text-brand-navy">
        {t(label)}
        {required ? <span className="text-[#C2410C]"> *</span> : <span className="font-normal text-[#5F6B80]"> {t("(optional)")}</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] text-[#B42318]">
          {t(error)}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-[#5F6B80]">
          {t(hint)}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Reusable lead form for demo, campaign and enterprise enquiries. Short by default (name,
 * business email, company, country); `variant="full"` adds job title, phone and requirement.
 * Suite interest is pre-selected from the page and can be changed when `showSuitePicker` is set.
 *
 * Honeypot, fill-time, attribution, error handling and analytics come from useLeadForm.
 */
export default function LeadCaptureForm({
  form,
  variant = "short",
  presetSuites = [],
  showSuitePicker = false,
  campaign,
  presetCountry,
  submitLabel = "Book a demo",
  title,
  successTitle = "Thanks, we have your details.",
  successBody = "We will be in touch within one business day.",
  onSuccess,
}: {
  form: LeadForm;
  variant?: "short" | "full";
  presetSuites?: readonly string[];
  showSuitePicker?: boolean;
  campaign?: string;
  presetCountry?: string;
  submitLabel?: string;
  title?: ReactNode;
  successTitle?: string;
  successBody?: string;
  /** Called after a successful save, e.g. to move the demo flow to the calendar step. */
  onSuccess?: (result: LeadCaptureResult) => void;
}) {
  const uid = useId();
  const suiteForAnalytics = presetSuites.length === 1 ? presetSuites[0] : undefined;
  const lead = useLeadForm(form, { suite: suiteForAnalytics, campaign });
  const [values, setValues] = useState<LeadCaptureValues>({
    name: "",
    email: "",
    company: "",
    jobTitle: "",
    country: presetCountry ?? "",
    phone: "",
    productInterest: [...presetSuites],
    requirement: "",
  });
  const [errors, setErrors] = useState<LeadCaptureErrors>({});
  const full = variant === "full";
  const id = (name: string) => `${uid}-${name}`;

  // Hand off to the parent once, after the save (e.g. the demo flow moves to the calendar).
  const handedOff = useRef(false);
  useEffect(() => {
    if (!lead.sent || !onSuccess || handedOff.current) return;
    handedOff.current = true;
    onSuccess({ name: values.name, email: values.email, company: values.company, productInterest: values.productInterest ?? [] });
  }, [lead.sent, onSuccess, values]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof LeadCaptureErrors]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const toggleSuite = (suite: string) =>
    setValues((prev) => {
      const current = prev.productInterest ?? [];
      return { ...prev, productInterest: current.includes(suite) ? current.filter((s) => s !== suite) : [...current, suite] };
    });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateLeadCapture(values);
    if (!result.ok) {
      setErrors(result.errors);
      const first = Object.keys(result.errors)[0];
      if (first) document.getElementById(id(first))?.focus();
      return;
    }
    const d = result.data;
    await lead.submit({
      name: d.name,
      email: d.email,
      company: d.company,
      jobTitle: d.jobTitle || undefined,
      country: d.country || undefined,
      phone: d.phone || undefined,
      productInterest: d.productInterest,
      requirement: d.requirement || undefined,
      campaign,
    });
  };

  if (lead.sent && !onSuccess) {
    return (
      <div role="status" className="flex flex-col items-start py-6">
        <CheckCircle2 size={32} className="text-[#1D9A5B]" aria-hidden />
        <p className="mt-4 text-[22px] font-medium tracking-[-0.02em] text-brand-navy">{t(successTitle)}</p>
        <p className="mt-2 max-w-sm text-[15px] leading-[1.6] text-[#5E6C84]">{t(successBody)}</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onFocus={lead.markStarted}
      className="relative"
      aria-describedby={lead.error ? `${uid}-form-error` : undefined}
    >
      <Honeypot inputRef={lead.honeypot} />
      {title ? <div className="mb-6">{title}</div> : null}
      <div className={`grid gap-4 ${full ? "sm:grid-cols-2" : ""}`}>
        <Field id={id("name")} label="Full name" required error={errors.name}>
          <input id={id("name")} name="name" autoComplete="name" value={values.name} onChange={onChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${id("name")}-error` : undefined} className={`${FIELD} ${errors.name ? "border-[#F04438]" : "border-[#DCE3ED]"}`} />
        </Field>
        <Field
          id={id("email")}
          label="Business email"
          required
          error={errors.email}
          hint={values.email && isFreeMailDomain(values.email) ? "A company email helps us prepare a relevant demo." : undefined}
        >
          <input id={id("email")} name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={onChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${id("email")}-error` : undefined} className={`${FIELD} ${errors.email ? "border-[#F04438]" : "border-[#DCE3ED]"}`} />
        </Field>
        <Field id={id("company")} label="Company" required error={errors.company}>
          <input id={id("company")} name="company" autoComplete="organization" value={values.company} onChange={onChange} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? `${id("company")}-error` : undefined} className={`${FIELD} ${errors.company ? "border-[#F04438]" : "border-[#DCE3ED]"}`} />
        </Field>
        <Field id={id("country")} label="Country" error={errors.country}>
          <select id={id("country")} name="country" value={values.country} onChange={onChange} className={`${FIELD} border-[#DCE3ED]`}>
            <option value="">{t("Choose a country")}</option>
            {LEAD_COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {t(c)}
              </option>
            ))}
          </select>
        </Field>
        {full ? (
          <>
            <Field id={id("jobTitle")} label="Job title" error={errors.jobTitle}>
              <input id={id("jobTitle")} name="jobTitle" autoComplete="organization-title" value={values.jobTitle} onChange={onChange} className={`${FIELD} ${errors.jobTitle ? "border-[#F04438]" : "border-[#DCE3ED]"}`} />
            </Field>
            <Field id={id("phone")} label="Phone" error={errors.phone}>
              <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" dir="ltr" value={values.phone} onChange={onChange} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? `${id("phone")}-error` : undefined} className={`${FIELD} text-start ${errors.phone ? "border-[#F04438]" : "border-[#DCE3ED]"}`} />
            </Field>
          </>
        ) : null}
      </div>

      {showSuitePicker ? (
        <fieldset className="mt-5">
          <legend className="text-[13.5px] font-medium text-brand-navy">
            {t("Which products are you interested in?")} <span className="font-normal text-[#5F6B80]">{t("(optional)")}</span>
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {SUITE_CHOICES.map((sid) => {
              const suite = productSuites[sid];
              const on = (values.productInterest ?? []).includes(sid);
              return (
                <label
                  key={sid}
                  className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-[13.5px] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-navy/30 ${on ? "border-brand-navy bg-[#F1F4F9] text-brand-navy" : "border-[#DCE3ED] bg-white text-[#3D4F6E] hover:border-[#C9D2DF]"}`}
                >
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => toggleSuite(sid)} />
                  {sid !== "enterprise" ? <span className="text-[12px] font-semibold text-[#C2410C]">{suite.code}</span> : null}
                  {t(suite.name)}
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {full ? (
        <div className="mt-4">
          <Field id={id("requirement")} label="What would you like to see?" error={errors.requirement}>
            <textarea id={id("requirement")} name="requirement" rows={3} value={values.requirement} onChange={onChange} className={`${FIELD} h-auto py-2.5 ${errors.requirement ? "border-[#F04438]" : "border-[#DCE3ED]"}`} />
          </Field>
        </div>
      ) : null}

      <div id={`${uid}-form-error`}>
        <FormError message={lead.error} />
      </div>
      <SubmitButton sending={lead.sending}>{t(submitLabel)}</SubmitButton>
      <p className="mt-4 text-[12.5px] leading-[1.5] text-[#5F6B80]">
        {t("We use these details to arrange your demo and follow up. See our")}{" "}
        <LocalA href="/privacy" className="underline underline-offset-2 hover:text-brand-navy">
          {t("privacy policy")}
        </LocalA>
        .
      </p>
    </form>
  );
}

