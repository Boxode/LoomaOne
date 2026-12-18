"use client";

import { Cpu, Layers, RefreshCw, ShieldCheck } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { getPricingContent } from "@/features/pricing/content/pricing";

const GUARANTEE_ICONS = [RefreshCw, ShieldCheck, Layers, Cpu];

export function PricingGuarantees() {
  const { locale, isSpanish } = useLocale();
  const { guarantees } = getPricingContent(locale);
  return (
    <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.14)] bg-[rgba(237,239,245,0.14)] sm:grid-cols-2 lg:grid-cols-4">
      {guarantees.map((g, idx) => {
        const Icon = GUARANTEE_ICONS[idx % GUARANTEE_ICONS.length];
        return (
          <div key={g.code} className="bg-[#07090E] p-4 sm:p-5">
            <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
              <span>{`${isSpanish ? "GARANTÍA" : "GUARANTEE"} // ${g.code}`}</span>
              <Icon size={13} aria-hidden="true" className="text-(--ai-star)" />
            </div>
            <p className="mt-2.5 text-sm font-medium text-(--text)">{g.title}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-(--muted-strong)">{g.detail}</p>
          </div>
        );
      })}
    </div>
  );
}
