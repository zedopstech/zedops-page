import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useI18n } from "@/i18n";
import { useIsMobile } from "@/hooks/use-mobile";
import { scrollMotionProps } from "@/hooks/useScrollSectionMotion";
import { framePad, Highlight, Section, SplitHeader } from "@/components/design-system/primitives";
import ProofSampleBadge from "@/components/home/ProofSampleBadge";
import { testimonials, type Testimonial } from "@/data/customerProof";

const arrowClass =
  "flex h-10 w-10 items-center justify-center rounded-md border border-[#E3E8F0] bg-white text-brand-navy transition-colors hover:border-brand-navy disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E3E8F0]";

/** The company's logo on a white tile: logos are dark ink, so the navy card needs the tile too. */
function CompanyLogo({ item }: { item: Testimonial }) {
  if (!item.logo) return null;
  return (
    <span className="flex h-11 w-24 shrink-0 items-center justify-center rounded-lg border border-[#E3E8F0] bg-white px-2.5">
      <img src={item.logo} alt="" loading="lazy" decoding="async" className="max-h-full max-w-full object-contain py-1.5" />
    </span>
  );
}

/** Who said it: the company, then the named person or role and where, once the quote is published. */
function Attribution({ item, dark = false }: { item: Testimonial; dark?: boolean }) {
  const { t } = useI18n();
  const muted = dark ? "text-white/60" : "text-[#616D82]";
  return (
    <figcaption className="flex items-center gap-3">
      <CompanyLogo item={item} />
      <span className="min-w-0">
        <bdi className={`line-clamp-2 text-[14px] font-medium leading-snug ${dark ? "text-white" : "text-brand-navy"}`}>
          {item.sample ? item.company : t(item.company)}
        </bdi>
        {item.sample ? null : (
          <span className={`block truncate text-[13px] ${muted}`}>
            {item.name ? `${item.name}, ${t(item.role)}` : t(item.role)} · {t(item.city)}, {t(item.country)}
          </span>
        )}
      </span>
    </figcaption>
  );
}

function FeaturedQuote({ item }: { item: Testimonial }) {
  const { t } = useI18n();
  return (
    <figure className="flex flex-col justify-between gap-10 rounded-xl bg-[#0E1B33] p-8 sm:p-10 lg:col-span-2">
      <Quote aria-hidden size={36} className="text-brand-orange" />
      <blockquote className="max-w-[40ch] text-[20px] font-medium leading-[1.4] tracking-[-0.02em] text-white sm:text-[24px]">
        {/* dir="auto": a quote keeps its own direction, so an English quote on the Arabic page ends correctly. */}
        <p dir="auto" lang={item.sample ? "en" : undefined}>
          {item.sample ? item.quote : t(item.quote)}
        </p>
      </blockquote>
      <Attribution item={item} dark />
    </figure>
  );
}

/** Every company behind the quotes, as a logo wall beside the featured quote. */
function CompanyWall({ items, drafts }: { items: Testimonial[]; drafts: boolean }) {
  const { t } = useI18n();
  const withLogos = items.filter((item) => item.logo);
  return (
    <div className="flex flex-col rounded-xl border border-[#E3E8F0] bg-[#F7F8FA] p-6 sm:p-8">
      <p className="text-[44px] font-medium leading-none tracking-[-0.05em] text-brand-navy">{items.length}</p>
      <p className="mt-3 text-[15px] font-medium leading-snug text-brand-navy">
        {drafts ? t("MEP and electromechanical contractors reviewing their wording") : t("MEP and EPC contractors on ZedOps")}
      </p>
      {withLogos.length > 0 ? (
        <ul className="mt-6 grid grid-cols-3 gap-2" aria-label={t("Companies")}>
          {withLogos.map((item) => (
            <li
              key={item.id}
              title={item.company}
              className="flex h-12 items-center justify-center rounded-md border border-[#E3E8F0] bg-white px-2"
            >
              <img src={item.logo} alt={item.company} loading="lazy" decoding="async" className="max-h-8 max-w-full object-contain" />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function QuoteCard({ item }: { item: Testimonial }) {
  const { t } = useI18n();
  return (
    <figure className="flex h-full flex-col justify-between gap-8 rounded-xl border border-[#E3E8F0] bg-white p-6 sm:p-7">
      <div>
        <Quote aria-hidden size={22} className="text-brand-orange" />
        <blockquote className="mt-4 text-[15px] leading-[1.6] text-brand-navy">
          <p dir="auto" lang={item.sample ? "en" : undefined}>
            {item.sample ? item.quote : t(item.quote)}
          </p>
        </blockquote>
      </div>
      <Attribution item={item} />
    </figure>
  );
}

/** The remaining quotes as one swipeable row with arrow controls, instead of a long wall of cards. */
function QuoteRow({ items }: { items: Testimonial[] }) {
  const { t } = useI18n();
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = () => {
    const track = trackRef.current;
    if (!track) return;
    // scrollLeft runs negative on a right-to-left page, so compare its magnitude.
    const offset = Math.abs(track.scrollLeft);
    setEdges({ start: offset < 4, end: offset + track.clientWidth >= track.scrollWidth - 4 });
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, []);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const rtl = getComputedStyle(track).direction === "rtl" ? -1 : 1;
    track.scrollBy({ left: direction * rtl * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <div className="mt-4">
      <ul
        ref={trackRef}
        onScroll={updateEdges}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li key={item.id} className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)]">
            <QuoteCard item={item} />
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" onClick={() => step(-1)} disabled={edges.start} aria-label={t("Previous testimonials")} className={arrowClass}>
          <ChevronLeft size={18} className="rtl:rotate-180" aria-hidden />
        </button>
        <button type="button" onClick={() => step(1)} disabled={edges.end} aria-label={t("Next testimonials")} className={arrowClass}>
          <ChevronRight size={18} className="rtl:rotate-180" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/** What MEP and EPC teams say about ZedOps. Not rendered until there is at least one published quote. */
export default function HomeTestimonials() {
  const { t } = useI18n();
  const isMobile = useIsMobile();
  if (testimonials.length === 0) return null;

  const featured = testimonials.find((item) => item.featured) ?? testimonials[0];
  const rest = testimonials.filter((item) => item !== featured);
  const draftsOnly = testimonials.every((item) => item.sample);

  return (
    <Section id="testimonials" labelledBy="dp-testimonials">
      <div className={`py-20 lg:py-28 ${framePad}`}>
        <motion.div {...scrollMotionProps(isMobile, { y: 16, duration: 0.4 })}>
          <SplitHeader
            id="dp-testimonials"
            title={
              draftsOnly ? (
                <>{t("Testimonial drafts, ")}<Highlight>{t("pending approval.")}</Highlight></>
              ) : (
                <>{t("Heard on site, ")}<Highlight>{t("not in a boardroom.")}</Highlight></>
              )
            }
            body={
              draftsOnly
                ? t("Proposed wording for each company to review.")
                : t("Engineers, surveyors and supervisors at MEP and EPC contractors in the UAE and Saudi Arabia on how their work changed.")
            }
            cta={draftsOnly ? <ProofSampleBadge label="Pending approval" /> : undefined}
          />
        </motion.div>

        <motion.div {...scrollMotionProps(isMobile, { y: 24, duration: 0.6 })} className="mt-14 lg:mt-16">
          <div className="grid gap-4 lg:grid-cols-3">
            <FeaturedQuote item={featured} />
            <CompanyWall items={testimonials} drafts={draftsOnly} />
          </div>
          {rest.length > 0 ? <QuoteRow items={rest} /> : null}
        </motion.div>
      </div>
    </Section>
  );
}
