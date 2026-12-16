"use client";

import { Film, Image as ImageIcon, Sliders, Sparkles, Wand2 } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { getPricingContent, type ModelCategory } from "@/features/pricing/content/pricing";
import { cn } from "@/shared/lib/utils";
import {
  CATEGORY_ACCENT,
  ESTIMATOR_PLAN_CREDITS,
  formatYield,
  type EstimatorPlanId,
} from "./pricing.helpers";

interface PricingCreditCatalogProps {
  activeCategory: ModelCategory;
  onCategoryChange: (category: ModelCategory) => void;
  estimatorPlan: EstimatorPlanId;
  onEstimatorPlanChange: (plan: EstimatorPlanId) => void;
}

export function PricingCreditCatalog({
  activeCategory,
  onCategoryChange,
  estimatorPlan,
  onEstimatorPlanChange,
}: PricingCreditCatalogProps) {
  const { locale, isSpanish } = useLocale();
  const { modelCategories, modelCatalog } = getPricingContent(locale);
  const activeCredits = ESTIMATOR_PLAN_CREDITS[estimatorPlan];
  const visibleModels =
    activeCategory === "all"
      ? modelCatalog
      : modelCatalog.filter((item) => item.category === activeCategory);

  return (
    <section
      id="modelos"
      aria-labelledby="models-ledger-heading"
      className="border-t border-[rgba(237,239,245,0.14)] bg-[#06070B] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(237,239,245,0.14)] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#22D3EE]">
              {isSpanish
                ? "03 // CONSUMO POR MODELO Y HERRAMIENTA"
                : "03 // CONSUMPTION BY MODEL & TOOL"}
            </p>
            <h2
              id="models-ledger-heading"
              className="mt-2 font-serif text-[2.1rem] leading-[1.04] tracking-[-0.02em] text-[var(--text)] sm:text-[2.7rem]"
            >
              {isSpanish
                ? "Transparencia total en imagen, video, edición y suite."
                : "Full transparency across image, video, editing, and suite."}
            </h2>
            <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[var(--muted-strong)]">
              {isSpanish
                ? "Filtra por categoría y compara cuántas generaciones o segundos de video rinde cada plan según el motor que elijas dentro de Looma Studio y la suite."
                : "Filter by category and compare how many generations or seconds of video each plan yields across Looma Studio and the office suite."}
            </p>
          </div>

          {/* Plan Yield Selector */}
          <div className="overflow-hidden rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
            <div className="border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] px-3.5 py-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              {isSpanish ? "SIMULAR RENDIMIENTO CON PLAN" : "SIMULATE YIELD WITH PLAN"}
            </div>
            <div
              role="group"
              aria-label={
                isSpanish
                  ? "Seleccionar plan para calcular rendimiento de modelos"
                  : "Select plan to estimate model yield"
              }
              className="grid grid-cols-3 divide-x divide-[rgba(237,239,245,0.14)]"
            >
              {(
                [
                  { id: "basico", label: isSpanish ? "Básico" : "Basic", cr: "1,000 cr" },
                  { id: "pro", label: "Pro", cr: "3,900 cr" },
                  { id: "max", label: "Studio Max", cr: "6,800 cr" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={estimatorPlan === item.id}
                  onClick={() => onEstimatorPlanChange(item.id)}
                  className={cn(
                    "cursor-pointer px-3.5 py-2.5 text-left font-mono transition-colors",
                    estimatorPlan === item.id
                      ? "bg-[#FFF4E0] text-[#05060A]"
                      : "text-[var(--muted-strong)] hover:bg-[#10131C] hover:text-[var(--text)]"
                  )}
                >
                  <span className="block text-[0.7rem] font-semibold">{item.label}</span>
                  <span className="block text-[0.58rem] opacity-75">{item.cr}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {modelCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onCategoryChange(cat.id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-[3px] border px-3.5 py-2 font-mono text-[0.68rem] uppercase tracking-[0.09em] transition-colors",
                  isSelected
                    ? "border-[#FFF4E0] bg-[#FFF4E0] font-semibold text-[#05060A]"
                    : "border-[rgba(237,239,245,0.16)] bg-[#080A0F] text-[var(--muted-strong)] hover:border-[rgba(237,239,245,0.34)] hover:text-[var(--text)]"
                )}
              >
                {cat.id === "image" && <ImageIcon size={12} aria-hidden="true" />}
                {cat.id === "video" && <Film size={12} aria-hidden="true" />}
                {cat.id === "editing" && <Wand2 size={12} aria-hidden="true" />}
                {cat.id === "suite" && <Sparkles size={12} aria-hidden="true" />}
                {cat.id === "all" && <Sliders size={12} aria-hidden="true" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Ledger Table */}
        <div className="mt-6 overflow-x-auto rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[rgba(237,239,245,0.14)] bg-[#0B0E14] font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                <th className="px-4 py-3 font-medium">
                  {isSpanish ? "Modelo o herramienta" : "Model or tool"}
                </th>
                <th className="px-4 py-3 font-medium">{isSpanish ? "Categoría" : "Category"}</th>
                <th className="px-4 py-3 font-medium">
                  {isSpanish ? "Uso dentro de Looma" : "Usage inside Looma"}
                </th>
                <th className="px-4 py-3 text-right font-medium">{isSpanish ? "Costo" : "Cost"}</th>
                <th className="px-4 py-3 text-right font-medium text-[var(--ai-star)]">
                  {isSpanish
                    ? `Rinde en plan ${estimatorPlan === "basico" ? "Básico" : estimatorPlan === "pro" ? "Pro" : "Studio Max"}`
                    : `Yield on ${estimatorPlan === "basico" ? "Basic" : estimatorPlan === "pro" ? "Pro" : "Studio Max"} plan`}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(237,239,245,0.08)] text-sm">
              {visibleModels.map((item) => {
                const accent = CATEGORY_ACCENT[item.category];
                return (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-[rgba(237,239,245,0.025)]"
                  >
                    <td className="px-4 py-3.5 align-top">
                      <p className="font-medium text-[var(--text)]">{item.name}</p>
                      <p className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                        {item.providerTag}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] whitespace-nowrap",
                          accent.badge
                        )}
                      >
                        <span
                          className="h-1.5 w-1.5"
                          style={{ backgroundColor: accent.dot }}
                          aria-hidden="true"
                        />
                        {item.categoryLabel}
                      </span>
                    </td>
                    <td className="max-w-[360px] px-4 py-3.5 align-top text-xs leading-relaxed text-[var(--muted-strong)]">
                      {item.suiteIntegration}
                    </td>
                    <td className="px-4 py-3.5 text-right align-top font-mono text-xs whitespace-nowrap text-[var(--text)] tabular-nums">
                      {item.creditsPerUnit === 0 ? (
                        <span className="text-[#6EE7B7]">0 cr</span>
                      ) : (
                        <span>{`${item.creditsPerUnit} cr / ${item.unitLabel}`}</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right align-top font-mono text-xs font-medium whitespace-nowrap text-[var(--ai-star)] tabular-nums">
                      {formatYield(activeCredits, item.creditsPerUnit, item.unitLabel, locale)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
