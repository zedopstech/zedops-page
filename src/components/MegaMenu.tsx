import { LocalA } from "@/components/LocalLink";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { dropdownMenus, visibleItems, type DropdownKey, type NavItem, type NavMenu, type NavSection } from "@/data/navDropdownMenus";
import { useI18n } from "@/i18n";

function ItemLink({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const { t } = useI18n();
  return (
    <LocalA
      href={item.href}
      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={onNavigate}
      className="group -mx-2.5 flex items-start gap-3 rounded-lg px-2.5 py-2.5 transition-colors hover:bg-[#F5F7FA] focus-visible:bg-[#F5F7FA] focus-visible:outline-none"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E3E8F0] bg-white text-[#5E6C84] shadow-[0_1px_2px_rgba(14,27,51,0.05)] transition-colors group-hover:border-[#FFCFB0] group-hover:text-brand-orange">
        <item.icon size={17} strokeWidth={1.7} aria-hidden />
      </span>
      <span className="min-w-0 pt-px">
        <span className="flex items-center gap-1.5 text-[14px] font-medium leading-snug text-brand-navy">
          {item.code ? <span className="text-[12px] font-semibold text-[#C2410C]">{item.code}</span> : null}
          {t(item.label)}
          {item.external ? <ArrowUpRight size={13} className="text-[#5F6B80]" aria-hidden /> : null}
        </span>
        <span className="mt-0.5 block text-[12.5px] leading-snug text-[#616D82]">{t(item.desc)}</span>
      </span>
    </LocalA>
  );
}

function CardLink({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const { t } = useI18n();
  return (
    <LocalA href={item.href} onClick={onNavigate} className="group block">
      <div className="aspect-[4/3] overflow-hidden rounded-md bg-[#EEF2F8]">
        {item.image ? (
          <img src={item.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : null}
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[14px] font-semibold text-brand-navy group-hover:text-brand-orange">
        {t(item.label)}
        <ArrowRight size={14} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 rtl:rotate-180" aria-hidden />
      </p>
      <p className="mt-1 text-[12.5px] leading-snug text-[#616D82]">{t(item.desc)}</p>
    </LocalA>
  );
}

function SectionBlock({ section, onNavigate }: { section: NavSection; onNavigate: () => void }) {
  const { t } = useI18n();
  const items = visibleItems(section);
  return (
    <div className="min-w-0">
      <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#5F6B80]">{t(section.heading)}</p>
      {section.layout === "cards" ? (
        <div className="grid grid-cols-4 gap-5 pt-1">
          {items.map((item) => (
            <CardLink key={item.href} item={item} onNavigate={onNavigate} />
          ))}
        </div>
      ) : (
        <div className={section.cols === 2 ? "grid grid-cols-2 gap-x-8" : ""}>
          {items.map((item) => (
            <ItemLink key={item.href} item={item} onNavigate={onNavigate} />
          ))}
        </div>
      )}
    </div>
  );
}

/** Desktop mega-menu panel for one top-level key, rendered from src/data/navDropdownMenus.ts. */
export default function MegaMenu({ active, onNavigate }: { active: DropdownKey; onNavigate: () => void }) {
  const { t } = useI18n();
  const menu: NavMenu = dropdownMenus[active];
  return (
    <div className="grid grid-cols-[240px_minmax(0,1fr)] gap-12 py-9">
      <div className="flex flex-col border-e border-[#EDF0F5] pe-10">
        <p className="text-[22px] font-medium tracking-[-0.03em] text-brand-navy">{t(menu.intro.title)}</p>
        <p className="mt-3 text-[14px] leading-[1.55] text-[#5E6C84]">{t(menu.intro.body)}</p>
        {menu.cta ? (
          <LocalA href={menu.cta.href} onClick={onNavigate} className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-navy hover:text-brand-orange">
            {t(menu.cta.label)}
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden />
          </LocalA>
        ) : null}
      </div>
      <div className="min-w-0">
        <div className={`grid gap-10 ${menu.grid}`}>
          {menu.sections.map((section) => (
            <SectionBlock key={section.heading} section={section} onNavigate={onNavigate} />
          ))}
        </div>
        {menu.band ? (
          <LocalA
            href={menu.band.href}
            onClick={onNavigate}
            className="group mt-7 flex items-center justify-between gap-6 rounded-lg bg-brand-navy px-5 py-4 text-white transition-colors hover:bg-[#0E1B33]"
          >
            <span className="flex items-center gap-3">
              <menu.band.icon size={18} className="text-[#FFB37F]" aria-hidden />
              <span className="text-[14.5px] font-semibold">{t(menu.band.label)}</span>
              <span className="text-[13.5px] text-white/70">{t(menu.band.desc)}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-white/90">
              {t(menu.band.action)} <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden />
            </span>
          </LocalA>
        ) : null}
      </div>
    </div>
  );
}
