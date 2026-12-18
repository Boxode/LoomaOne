"use client";

import { useLocale } from "@/shared/layout/LocaleProvider";
import { cn } from "@/shared/lib/utils";

interface Props {
  billing: "annual" | "monthly";
  onBillingChange: (billing: "annual" | "monthly") => void;
}

export function PricingBillingToggle({ billing, onBillingChange }: Props) {
  const { isSpanish } = useLocale();
  return (
    <div className="w-full max-w-[390px] overflow-hidden rounded-[4px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]">
      <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] px-3.5 py-2 font-mono text-[0.58rem] uppercase tracking-[0.14em]">
        <span className="text-(--muted)">
          {isSpanish ? "CICLO DE FACTURACIÓN" : "BILLING CYCLE"}
        </span>
        <span className="text-[#6EE7B7]">
          {billing === "annual"
            ? isSpanish
              ? "20% OFF APLICADO"
              : "20% OFF APPLIED"
            : isSpanish
              ? "CAMBIA A ANUAL · -20%"
              : "SWITCH TO ANNUAL · -20%"}
        </span>
      </div>
      <div
        role="group"
        aria-label={
          isSpanish
            ? "Cambiar entre facturación anual o mensual"
            : "Switch between annual and monthly billing"
        }
        className="grid grid-cols-2 divide-x divide-[rgba(237,239,245,0.14)]"
      >
        <button
          type="button"
          aria-pressed={billing === "annual"}
          onClick={() => onBillingChange("annual")}
          className={cn(
            "flex cursor-pointer items-center justify-between gap-2 px-4 py-2.5 text-left font-mono text-xs transition-colors",
            billing === "annual"
              ? "bg-[#FFF4E0] font-semibold text-[#05060A]"
              : "text-(--muted-strong) hover:bg-[#10131C] hover:text-(--text)"
          )}
        >
          <span>{isSpanish ? "Anual" : "Annual"}</span>
          <span
            className={cn(
              "rounded-[2px] px-1.5 py-0.5 text-[0.58rem] uppercase",
              billing === "annual"
                ? "bg-[#05060A] text-[#6EE7B7]"
                : "bg-[rgba(16,185,129,0.14)] text-[#6EE7B7]"
            )}
          >
            -20%
          </span>
        </button>
        <button
          type="button"
          aria-pressed={billing === "monthly"}
          onClick={() => onBillingChange("monthly")}
          className={cn(
            "flex cursor-pointer items-center justify-between gap-2 px-4 py-2.5 text-left font-mono text-xs transition-colors",
            billing === "monthly"
              ? "bg-[#FFF4E0] font-semibold text-[#05060A]"
              : "text-(--muted-strong) hover:bg-[#10131C] hover:text-(--text)"
          )}
        >
          <span>{isSpanish ? "Mensual" : "Monthly"}</span>
          <span className="text-[0.6rem] opacity-65">FLEX</span>
        </button>
      </div>
    </div>
  );
}
