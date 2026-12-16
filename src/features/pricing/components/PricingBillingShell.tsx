"use client";

import { useState } from "react";
import { cn } from "@/shared/lib/utils";

interface PricingBillingShellProps {
  billingMonthly: string;
  billingAnnual: string;
}

/**
 * Architectural billing switchboard setting `data-billing` on #precios
 * so all pricing tiers stay Server-rendered with zero hydration overhead.
 */
export function PricingBillingShell({ billingMonthly, billingAnnual }: PricingBillingShellProps) {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");

  function selectBilling(next: "monthly" | "annual") {
    setBilling(next);
    document.getElementById("precios")?.setAttribute("data-billing", next);
  }

  return (
    <div className="overflow-hidden rounded-[4px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]">
      <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] px-3.5 py-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--muted)]">
        <span>MODALIDAD DE CICLO</span>
        <span className="text-[var(--ai-star)]">
          {billing === "annual" ? "ANUAL ACTIVO" : "MENSUAL ACTIVO"}
        </span>
      </div>
      <div
        role="group"
        aria-label="Ciclo de facturación"
        className="grid grid-cols-2 divide-x divide-[rgba(237,239,245,0.14)]"
      >
        <button
          type="button"
          aria-pressed={billing === "monthly"}
          onClick={() => selectBilling("monthly")}
          className={cn(
            "flex cursor-pointer items-center justify-between gap-2 px-4 py-2.5 text-left font-mono text-xs transition-colors",
            billing === "monthly"
              ? "bg-[#FFF4E0] font-semibold text-[#05060A]"
              : "text-[var(--muted-strong)] hover:bg-[#10131C] hover:text-[var(--text)]"
          )}
        >
          <span>{billingMonthly}</span>
          <span className="text-[0.6rem] opacity-65">01</span>
        </button>
        <button
          type="button"
          aria-pressed={billing === "annual"}
          onClick={() => selectBilling("annual")}
          className={cn(
            "flex cursor-pointer items-center justify-between gap-2 px-4 py-2.5 text-left font-mono text-xs transition-colors",
            billing === "annual"
              ? "bg-[#FFF4E0] font-semibold text-[#05060A]"
              : "text-[var(--muted-strong)] hover:bg-[#10131C] hover:text-[var(--text)]"
          )}
        >
          <span>{billingAnnual}</span>
          <span className="text-[0.6rem] opacity-65">02</span>
        </button>
      </div>
    </div>
  );
}
