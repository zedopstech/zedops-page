import { useI18n } from "@/i18n";

/** Marks placeholder customer proof, which only renders in dev and sample previews (see src/data/customerProof.samples.ts). */
export default function ProofSampleBadge({ dark = false, label = "Sample" }: { dark?: boolean; label?: "Sample" | "Sample data" | "Pending approval" }) {
  const { t } = useI18n();
  return (
    <span
      title={t("Placeholder content: not shown on the live site")}
      className={`inline-flex items-center rounded-[4px] border border-dashed px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${
        dark ? "border-white/40 text-white/70" : "border-[#B4BDCB] text-[#5E6C84]"
      }`}
    >
      {t(label)}
    </span>
  );
}
