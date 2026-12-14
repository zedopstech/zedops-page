import { ChevronRight } from "lucide-react";
import { LocalA } from "@/components/LocalLink";
import { t } from "@/i18n";

/** "Products / Zed-SC / Module" trail drawn above a hero eyebrow. The last item is the current page. */
export default function ProductBreadcrumb({ trail }: { trail: readonly { label: string; href?: string }[] }) {
  return (
    <nav aria-label={t("Breadcrumb")}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#5F6B80]">
        {trail.map((item, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {index > 0 ? <ChevronRight size={13} className="rtl:rotate-180" aria-hidden /> : null}
              {item.href && !last ? (
                <LocalA href={item.href} className="hover:text-brand-navy">
                  {t(item.label)}
                </LocalA>
              ) : (
                <span aria-current={last ? "page" : undefined} className={last ? "font-medium text-brand-navy" : undefined}>
                  {t(item.label)}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
