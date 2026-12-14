import { useState } from "react";
import { t } from "@/i18n";
import { framePad, Muted, Section, SplitHeader } from "@/components/design-system/primitives";
import ProductScreens from "@/components/product/ProductScreens";
import { productSuites, SUITE_ORDER } from "@/data/productSuites";

/**
 * Real product screens, one tab per suite that has a captured screenshot. Suites without one are
 * left out rather than shown as a mock here: this section promises the actual product.
 */
export default function HomeProductTour() {
  const withScreens = SUITE_ORDER.map((id) => productSuites[id]).filter((s) => s.screens.length > 0);
  const [active, setActive] = useState(0);
  if (!withScreens.length) return null;
  const suite = withScreens[active] ?? withScreens[0]!;
  return (
    <Section labelledBy="home-tour-title">
      <div className={`pt-20 pb-10 lg:pt-28 lg:pb-12 ${framePad}`}>
        <SplitHeader
          id="home-tour-title"
          title={
            <>
              {t("The actual product.")} <Muted>{t("Not a mock-up.")}</Muted>
            </>
          }
          body={t("Screens from ZedOps as your team will use it. More walkthroughs are on the way.")}
        />
        {withScreens.length > 1 ? (
          <div role="tablist" aria-label={t("Product screens")} className="mt-8 flex flex-wrap gap-2">
            {withScreens.map((s, index) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                onClick={() => setActive(index)}
                className={`rounded-md border px-3 py-1.5 text-[13.5px] font-medium transition-colors ${index === active ? "border-brand-navy bg-brand-navy text-white" : "border-[#DCE3ED] bg-white text-[#3D4F6E] hover:border-[#C9D2DF]"}`}
              >
                {s.code} · {t(s.name)}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <div className="border-t border-[#E8ECF2] bg-[#F7F8FA] px-5 py-10 sm:px-8 sm:py-14 lg:px-14">
        <ProductScreens key={suite.id} screens={suite.screens} sceneId={suite.sceneId} />
      </div>
    </Section>
  );
}
