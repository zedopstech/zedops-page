import { useCallback, useEffect, useRef, useState } from "react";
import { CalendarCheck, CalendarDays, CheckCircle2, Mail } from "lucide-react";
import { LocalA } from "@/components/LocalLink";
import { useSEO } from "@/hooks/useSEO";
import { useI18n } from "@/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CalInlineEmbed, { type CalBooking } from "@/components/CalInlineEmbed";
import LeadCaptureForm, { type LeadCaptureResult } from "@/components/forms/LeadCaptureForm";
import { framePad, Muted, Section } from "@/components/design-system/primitives";
import { contact } from "@/data/contact";
import { getProductSuite } from "@/data/productSuites";
import { readAttribution } from "@/lib/leads";
import { trackEvent, trackEventOnce } from "@/lib/analytics";

type Step = "details" | "calendar" | "booked";

const EXPECT = [
  { title: "Tailored to your suites", body: "We focus the demo on the products you choose, using workflows from MEP and EPC projects." },
  { title: "With the people who build it", body: "You talk to the ZedOps product team, not a script." },
  { title: "Your questions answered", body: "Bring your current process; we will show where it fits and where it does not." },
] as const;

/** ?suite=supply-chain,financial-control and ?campaign=... from the URL, read after mount. */
function readQuery(): { suites: string[]; campaign?: string } {
  const q = new URLSearchParams(window.location.search);
  const suites = (q.get("suite") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => getProductSuite(s));
  return { suites, campaign: q.get("campaign") ?? undefined };
}

/**
 * Book a demo: details first (saved as a `demo` lead), then the Cal.com calendar prefilled with
 * those details, then a confirmation. The confirmation and `demo_booking_completed` only happen
 * on Cal.com's booking-success event, never on a click.
 */
export default function DemoPage() {
  const { t } = useI18n();
  useSEO({
    title: "Book a Demo – ZedOps",
    description: "Book a live ZedOps demo for your team. Choose the product suites you want to see and pick a time that suits you.",
  });

  const [step, setStep] = useState<Step>("details");
  const [query, setQuery] = useState<{ suites: string[]; campaign?: string } | null>(null);
  const [visitor, setVisitor] = useState<LeadCaptureResult | null>(null);
  const [calendarDown, setCalendarDown] = useState(false);
  const bookedOnce = useRef(false);

  // The URL is only read in the browser, so the prerendered page and the first render agree.
  useEffect(() => setQuery(readQuery()), []);

  const suites = visitor?.productInterest.length ? visitor.productInterest : (query?.suites ?? []);
  const suiteParam = suites.join(",") || undefined;

  const onDetails = useCallback(
    (result: LeadCaptureResult) => {
      setVisitor(result);
      setStep("calendar");
      const suite = result.productInterest.join(",") || undefined;
      trackEventOnce("demo", "demo_booking_started", { product_suite: suite, campaign_name: query?.campaign, cta_location: "demo_page" });
      if (result.productInterest.includes("enterprise")) trackEventOnce("enterprise", "enterprise_interest", { cta_location: "demo_form" });
    },
    [query?.campaign],
  );

  const onBooked = useCallback(
    (booking: CalBooking) => {
      if (bookedOnce.current) return;
      bookedOnce.current = true;
      setStep("booked");
      trackEventOnce(booking.uid, "demo_booking_completed", { product_suite: suiteParam, campaign_name: query?.campaign });
    },
    [suiteParam, query?.campaign],
  );

  const attribution = typeof window === "undefined" ? {} : readAttribution();
  const metadata = {
    source: "website",
    suite: suiteParam,
    campaign: query?.campaign ?? attribution.utmCampaign,
    utm_source: attribution.utmSource,
    utm_medium: attribution.utmMedium,
    company: visitor?.company,
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-brand-navy">
      <Navbar />
      <main id="main">
        <PageHero
          pill={t("Book a demo")}
          PillIcon={CalendarDays}
          title={
            <>
              {t("See ZedOps on work like yours.")} <Muted>{t("Live, with our team.")}</Muted>
            </>
          }
          subtitle={t("Tell us a little about your company and the suites you want to see, then pick a time that suits you.")}
        />

        <Section tone="mist" labelledBy="demo-step-title">
          <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className={`py-12 lg:py-16 ${framePad}`}>
              <ol className="space-y-2" aria-label={t("Booking steps")}>
                {(["details", "calendar", "booked"] as const).map((s, index) => {
                  const done = ["details", "calendar", "booked"].indexOf(step) > index;
                  const current = step === s;
                  return (
                    <li key={s} aria-current={current ? "step" : undefined} className={`flex items-center gap-3 text-[14.5px] ${current ? "font-semibold text-brand-navy" : done ? "text-[#1D7A4B]" : "text-[#5F6B80]"}`}>
                      <span className={`flex h-6 w-6 items-center justify-center rounded-full border text-[12px] ${current ? "border-brand-navy" : done ? "border-[#1D7A4B]" : "border-[#C9D2DF]"}`}>
                        {done ? <CheckCircle2 size={14} aria-hidden /> : index + 1}
                      </span>
                      {t(s === "details" ? "Your details" : s === "calendar" ? "Pick a time" : "Confirmed")}
                    </li>
                  );
                })}
              </ol>
              <ul className="mt-10 divide-y divide-[#E3E8F0] border-y border-[#E3E8F0]">
                {EXPECT.map((item) => (
                  <li key={item.title} className="py-4">
                    <p className="text-[15px] font-medium text-brand-navy">{t(item.title)}</p>
                    <p className="mt-1 text-[14px] leading-[1.55] text-[#5E6C84]">{t(item.body)}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 flex items-start gap-2 text-[14px] leading-[1.6] text-[#5E6C84]">
                <Mail size={16} className="mt-0.5 shrink-0 text-brand-orange" aria-hidden />
                <span>
                  {t("Prefer email?")}{" "}
                  <LocalA href={`mailto:${contact.salesEmail}`} className="font-medium text-brand-navy underline underline-offset-2">
                    {contact.salesEmail}
                  </LocalA>
                </span>
              </p>
            </div>

            <div className="border-t border-[#E3E8F0] bg-white px-5 py-12 sm:px-8 lg:border-t-0 lg:border-s lg:px-14 lg:py-16">
              {step === "details" ? (
                <>
                  <h2 id="demo-step-title" className="text-[22px] font-medium tracking-[-0.025em] text-brand-navy">
                    {t("Your details")}
                  </h2>
                  <p className="mt-1.5 mb-6 text-[14.5px] text-[#5E6C84]">{t("Only name, business email and company are required.")}</p>
                  {/* Remount once the URL presets are known, so the suite chips start selected. */}
                  <LeadCaptureForm
                    key={query ? query.suites.join(",") || "none" : "pending"}
                    form="demo"
                    variant="full"
                    showSuitePicker
                    presetSuites={query?.suites ?? []}
                    campaign={query?.campaign}
                    submitLabel="Continue to calendar"
                    onSuccess={onDetails}
                  />
                </>
              ) : null}

              {step === "calendar" ? (
                <>
                  <h2 id="demo-step-title" className="text-[22px] font-medium tracking-[-0.025em] text-brand-navy">
                    {t("Pick a time")}
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#616D82]">
                    {t("We have your details. The calendar is provided by Cal.com.")}{" "}
                    <a href={`https://cal.com/${contact.demoCalLink}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-navy">
                      {t("Open it in a new tab")}
                    </a>
                    .
                  </p>
                  {calendarDown ? (
                    <div role="alert" className="mt-6 rounded-lg border border-[#F5C2B8] bg-[#FFF5F2] px-4 py-4 text-[14.5px] leading-[1.6] text-[#9A3412]">
                      {t("The calendar did not load. We have your details and will email you to arrange a time, or you can open the calendar in a new tab above.")}
                    </div>
                  ) : null}
                  <div className="mt-6">
                    <CalInlineEmbed
                      calLink={contact.demoCalLink}
                      prefill={{ name: visitor?.name, email: visitor?.email }}
                      metadata={metadata}
                      onBooked={onBooked}
                      onUnavailable={() => {
                        setCalendarDown(true);
                        trackEvent("lead_form_error", { form_type: "demo", error_type: "calendar_unavailable" });
                      }}
                    />
                  </div>
                </>
              ) : null}

              {step === "booked" ? (
                <div role="status" className="flex min-h-[360px] flex-col items-start justify-center">
                  <CalendarCheck size={36} className="text-[#1D9A5B]" aria-hidden />
                  <h2 id="demo-step-title" className="mt-5 text-[28px] font-medium tracking-[-0.03em] text-brand-navy">
                    {t("Your demo is booked.")}
                  </h2>
                  <p className="mt-2 max-w-sm text-[16px] leading-[1.6] text-[#5E6C84]">{t("Cal.com has sent the invitation to your email. We look forward to speaking with you.")}</p>
                  <LocalA href="/products" className="mt-8 text-[15px] font-medium text-brand-navy underline underline-offset-4 hover:text-brand-orange">
                    {t("Explore the products while you wait")}
                  </LocalA>
                </div>
              ) : null}
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
