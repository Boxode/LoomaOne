"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Coins } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { getPricingContent } from "@/features/pricing/content/pricing";
import { CheckoutButton } from "@/features/billing/components/CheckoutButton";
import { LoomaStar } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { CATEGORY_ACCENT, getPlanBadgeStyle } from "./pricing.helpers";

export function PricingPlanMatrix({ billing }: { billing: "annual" | "monthly" }) {
  const { locale, isSpanish } = useLocale();
  const { plans } = getPricingContent(locale);
  return (
    <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)]">
      <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.14)] md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
        {plans.map((plan) => {
          const displayedPrice = billing === "annual" ? plan.annualMonthlyPrice : plan.monthlyPrice;
          const struckPrice =
            billing === "annual" ? plan.annualStrikethrough : plan.monthlyStrikethrough;
          const isCustom = plan.creditsAmount === null;

          return (
            <article
              key={plan.id}
              style={
                plan.highlighted
                  ? { boxShadow: "inset 0 2px 0 #10B981" }
                  : plan.id === "max"
                    ? { boxShadow: "inset 0 2px 0 #FFF4E0" }
                    : undefined
              }
              className={cn(
                "flex flex-col justify-between p-6",
                plan.highlighted ? "bg-[#0C1017]" : "bg-[#080A0F]"
              )}
            >
              <div>
                <div className="flex min-h-[24px] items-center justify-between gap-2">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
                    {plan.code}
                  </span>
                  {plan.badge && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.09em]",
                        getPlanBadgeStyle(plan.badgeColor)
                      )}
                    >
                      {plan.highlighted && <LoomaStar size={9} glow={false} />}
                      {plan.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-serif text-[2.05rem] leading-none text-(--text)">
                  {plan.name}
                </h3>

                <p className="mt-2.5 min-h-[42px] text-[0.82rem] leading-relaxed text-(--muted-strong)">
                  {plan.audience}
                </p>

                <div className="mt-5 border-y border-[rgba(237,239,245,0.12)] py-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[2rem] font-semibold leading-none tracking-tight text-(--text) tabular-nums">
                      {displayedPrice}
                    </span>
                    {!isCustom && (
                      <span className="font-mono text-xs text-(--muted)">
                        {isSpanish ? "/ mes" : "/ mo"}
                      </span>
                    )}
                    {struckPrice && (
                      <span className="font-mono text-xs text-(--muted) line-through opacity-75">
                        {struckPrice}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 min-h-[18px] font-mono text-[0.62rem] text-(--muted)">
                    {billing === "annual"
                      ? plan.annualBilledTotal
                      : isCustom
                        ? isSpanish
                          ? "Facturación mensual o anual"
                          : "Monthly or annual billing"
                        : isSpanish
                          ? "Facturación mensual · Cancela cuando quieras"
                          : "Monthly billing · Cancel anytime"}
                    {billing === "annual" && plan.annualSavings && (
                      <span className="ml-1.5 text-[#6EE7B7]">· {plan.annualSavings}</span>
                    )}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 rounded-[3px] border border-[rgba(255,244,224,0.22)] bg-[rgba(255,244,224,0.04)] px-3 py-2 font-mono text-[0.7rem] text-(--ai-star)">
                  <span className="inline-flex items-center gap-1.5">
                    <Coins size={13} aria-hidden="true" />
                    {plan.creditsLabel}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-(--muted)">
                    {isCustom
                      ? isSpanish
                        ? "ALCANCE CORPORATIVO"
                        : "ENTERPRISE SCOPE"
                      : isSpanish
                        ? "CAPACIDAD ESTIMADA"
                        : "ESTIMATED CAPACITY"}
                  </p>
                  <ul className="mt-2 space-y-2 text-[0.79rem] leading-snug text-(--muted-strong)">
                    {plan.outputs.map((out) => (
                      <li key={out.label} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0"
                          style={{ backgroundColor: CATEGORY_ACCENT[out.category].dot }}
                        />
                        <span>{out.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="mt-5 divide-y divide-[rgba(237,239,245,0.08)] border-t border-[rgba(237,239,245,0.1)] pt-1 text-[0.79rem] text-(--text)">
                  {plan.highlights.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 py-2.5">
                      <Check
                        size={13}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-(--ai-star)"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[rgba(237,239,245,0.1)] pt-4">
                <p className="mb-3 font-mono text-[0.6rem] uppercase tracking-widest text-(--muted)">
                  {plan.ownershipNote}
                </p>
                {(() => {
                  const ctaClass = cn(
                    "inline-flex h-11 w-full items-center justify-center gap-2 rounded-[3px] font-mono text-xs uppercase tracking-[0.08em] transition-all disabled:cursor-wait disabled:opacity-70",
                    plan.highlighted
                      ? "border border-[#10B981] bg-[#10B981] font-semibold text-[#05060A] shadow-[3px_3px_0_rgba(16,185,129,0.28)] hover:bg-[#34D399]"
                      : plan.id === "max"
                        ? "border border-[#FFF4E0] bg-[#FFF4E0] font-semibold text-[#05060A] shadow-[3px_3px_0_rgba(255,244,224,0.24)] hover:bg-[#FFF9ED]"
                        : "border border-[rgba(237,239,245,0.22)] bg-[#0E1118] text-(--text) hover:border-(--ai-star) hover:text-(--ai-star)"
                  );
                  const content = (
                    <>
                      <span>{plan.ctaLabel}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </>
                  );
                  return plan.id === "equipo" ? (
                    <Link href={plan.ctaHref} className={ctaClass}>
                      {content}
                    </Link>
                  ) : (
                    <CheckoutButton item={plan.id} interval={billing} className={ctaClass}>
                      {content}
                    </CheckoutButton>
                  );
                })()}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
