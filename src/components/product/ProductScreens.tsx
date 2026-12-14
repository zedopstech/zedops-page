import { t } from "@/i18n";
import { moduleScenes } from "@/components/mocks/scenes";
import type { SuiteScreen } from "@/types/productSuite";

/**
 * Product visual for a suite. Real screenshots win; without one, the module's illustrative
 * scenes are drawn and captioned as illustrative, so nothing passes for real UI that isn't.
 */
export default function ProductScreens({
  screens,
  sceneId,
  eager = false,
}: {
  screens: readonly SuiteScreen[];
  sceneId: string;
  /** Above the fold: load the first screenshot eagerly. */
  eager?: boolean;
}) {
  const shot = screens[0];
  if (shot) {
    return (
      <figure dir="ltr" className="mx-auto max-w-[1040px]">
        <div className="overflow-hidden rounded-xl border border-[#DCE3ED] bg-white shadow-[0_24px_60px_-32px_rgba(14,27,51,0.35)]">
          <img
            src={shot.src}
            alt={t(shot.alt)}
            width={shot.width}
            height={shot.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="block h-auto w-full"
          />
        </div>
        <figcaption className="mt-4 text-center text-[12px] text-[#5F6B80]">{t(shot.caption)}</figcaption>
      </figure>
    );
  }
  const [A, B] = moduleScenes[sceneId] ?? moduleScenes.core!;
  return (
    <figure>
      <div dir="ltr" className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="mx-auto w-full max-w-[520px]">
          <A />
        </div>
        <div className="mx-auto hidden w-full max-w-[520px] lg:block">
          <B />
        </div>
      </div>
      <figcaption className="mt-4 text-center text-[12px] text-[#5F6B80]">{t("Illustrative product views")}</figcaption>
    </figure>
  );
}
