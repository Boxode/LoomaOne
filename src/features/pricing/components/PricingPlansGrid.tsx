"use client";

import { useLocale } from "@/shared/layout/LocaleProvider";
import { PricingBillingToggle } from "./PricingBillingToggle";
import { PricingGuarantees } from "./PricingGuarantees";
import { PricingPlanMatrix } from "./PricingPlanMatrix";

interface PricingPlansGridProps {
  billing: "annual" | "monthly";
  onBillingChange: (billing: "annual" | "monthly") => void;
}

export function PricingPlansGrid({ billing, onBillingChange }: PricingPlansGridProps) {
  const { isSpanish } = useLocale();
  return (
    <section
      aria-labelledby="plans-matrix-heading"
      className="mx-auto max-w-[1260px] px-4 pb-16 sm:px-8"
    >
      <div className="flex flex-col justify-between gap-6 border-t border-[rgba(237,239,245,0.14)] pt-10 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-(--ai-star)">
            {isSpanish ? "02 // ELIGE TU PLAN EN LA NUBE" : "02 // CHOOSE YOUR CLOUD PLAN"}
          </p>
          <h2
            id="plans-matrix-heading"
            className="mt-2 font-serif text-[2.15rem] leading-[1.02] tracking-[-0.02em] text-(--text) sm:text-[2.75rem]"
          >
            {isSpanish
              ? "Todos los planes de pago incluyen video, imagen y edición IA."
              : "Every paid plan includes AI video, image, and editing."}
          </h2>
          <p className="mt-2.5 text-sm text-(--muted-strong)">
            {isSpanish
              ? "Precios mostrados en USD. Cambia o cancela tu ciclo en cualquier momento."
              : "Prices shown in USD. Switch or cancel your billing cycle anytime."}
          </p>
        </div>

        {/* Swiss Ruled Billing Toggle */}
        <PricingBillingToggle billing={billing} onBillingChange={onBillingChange} />
      </div>

      <PricingPlanMatrix billing={billing} />
      <PricingGuarantees />
    </section>
  );
}
