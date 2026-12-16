"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Coins, Cpu, Layers, RefreshCw, ShieldCheck } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { getPricingContent } from "@/features/pricing/content/pricing";
import { LoomaStar } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { CATEGORY_ACCENT, getPlanBadgeStyle } from "./pricing.helpers";

const GUARANTEE_ICONS = [RefreshCw, ShieldCheck, Layers, Cpu];

interface PricingPlansGridProps {
  billing: "annual" | "monthly";
  onBillingChange: (billing: "annual" | "monthly") => void;
}

export function PricingPlansGrid({ billing, onBillingChange }: PricingPlansGridProps) {
  const { locale, isSpanish } = useLocale();
  const { plans, guarantees } = getPricingContent(locale);
  return (
    <section
      aria-labelledby="plans-matrix-heading"
      className="mx-auto max-w-[1260px] px-4 pb-16 sm:px-8"
    >
      <div className="flex flex-col justify-between gap-6 border-t border-[rgba(237,239,245,0.14)] pt-10 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[var(--ai-star)]">
            {isSpanish ? "02 // ELIGE TU PLAN EN LA NUBE" : "02 // CHOOSE YOUR CLOUD PLAN"}
          </p>
          <h2
            id="plans-matrix-heading"
            className="mt-2 font-serif text-[2.15rem] leading-[1.02] tracking-[-0.02em] text-[var(--text)] sm:text-[2.75rem]"
          >
            {isSpanish
              ? "Todos los planes de pago incluyen video, imagen y edición IA."
              : "Every paid plan includes AI video, image, and editing."}
          </h2>
          <p className="mt-2.5 text-sm text-[var(--muted-strong)]">
            {isSpanish
              ? "Precios mostrados en USD. Cambia o cancela tu ciclo en cualquier momento."
              : "Prices shown in USD. Switch or cancel your billing cycle anytime."}
          </p>
        </div>

        {/* Swiss Ruled Billing Toggle */}
        <div className="w-full max-w-[390px] overflow-hidden rounded-[4px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]">
          <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.1)] bg-[#0B0E14] px-3.5 py-2 font-mono text-[0.58rem] uppercase tracking-[0.14em]">
            <span className="text-[var(--muted)]">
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
                  : "text-[var(--muted-strong)] hover:bg-[#10131C] hover:text-[var(--text)]"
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
                  : "text-[var(--muted-strong)] hover:bg-[#10131C] hover:text-[var(--text)]"
              )}
            >
              <span>{isSpanish ? "Mensual" : "Monthly"}</span>
              <span className="text-[0.6rem] opacity-65">FLEX</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4-Column Ruled Matrix */}
      <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)]">
        <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.14)] md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
          {plans.map((plan) => {
            const displayedPrice =
              billing === "annual" ? plan.annualMonthlyPrice : plan.monthlyPrice;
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
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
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

                  <h3 className="mt-3 font-serif text-[2.05rem] leading-none text-[var(--text)]">
                    {plan.name}
                  </h3>

                  <p className="mt-2.5 min-h-[42px] text-[0.82rem] leading-relaxed text-[var(--muted-strong)]">
                    {plan.audience}
                  </p>

                  <div className="mt-5 border-y border-[rgba(237,239,245,0.12)] py-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[2rem] font-semibold leading-none tracking-tight text-[var(--text)] tabular-nums">
                        {displayedPrice}
                      </span>
                      {!isCustom && (
                        <span className="font-mono text-xs text-[var(--muted)]">
                          {isSpanish ? "/ mes" : "/ mo"}
                        </span>
                      )}
                      {struckPrice && (
                        <span className="font-mono text-xs text-[var(--muted)] line-through opacity-75">
                          {struckPrice}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 min-h-[18px] font-mono text-[0.62rem] text-[var(--muted)]">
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

                  <div className="mt-4 flex items-center justify-between gap-2 rounded-[3px] border border-[rgba(255,244,224,0.22)] bg-[rgba(255,244,224,0.04)] px-3 py-2 font-mono text-[0.7rem] text-[var(--ai-star)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Coins size={13} aria-hidden="true" />
                      {plan.creditsLabel}
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                      {isCustom
                        ? isSpanish
                          ? "ALCANCE CORPORATIVO"
                          : "ENTERPRISE SCOPE"
                        : isSpanish
                          ? "CAPACIDAD ESTIMADA"
                          : "ESTIMATED CAPACITY"}
                    </p>
                    <ul className="mt-2 space-y-2 text-[0.79rem] leading-snug text-[var(--muted-strong)]">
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

                  <ul className="mt-5 divide-y divide-[rgba(237,239,245,0.08)] border-t border-[rgba(237,239,245,0.1)] pt-1 text-[0.79rem] text-[var(--text)]">
                    {plan.highlights.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 py-2.5">
                        <Check
                          size={13}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[var(--ai-star)]"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[rgba(237,239,245,0.1)] pt-4">
                  <p className="mb-3 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                    {plan.ownershipNote}
                  </p>
                  <Link
                    href={plan.ctaHref}
                    className={cn(
                      "inline-flex h-11 w-full items-center justify-center gap-2 rounded-[3px] font-mono text-xs uppercase tracking-[0.08em] transition-all",
                      plan.highlighted
                        ? "border border-[#10B981] bg-[#10B981] font-semibold text-[#05060A] shadow-[3px_3px_0_rgba(16,185,129,0.28)] hover:bg-[#34D399]"
                        : plan.id === "max"
                          ? "border border-[#FFF4E0] bg-[#FFF4E0] font-semibold text-[#05060A] shadow-[3px_3px_0_rgba(255,244,224,0.24)] hover:bg-[#FFF9ED]"
                          : "border border-[rgba(237,239,245,0.22)] bg-[#0E1118] text-[var(--text)] hover:border-[var(--ai-star)] hover:text-[var(--ai-star)]"
                    )}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 4 Guarantees Ledger Strip */}
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.14)] bg-[rgba(237,239,245,0.14)] sm:grid-cols-2 lg:grid-cols-4">
        {guarantees.map((g, idx) => {
          const Icon = GUARANTEE_ICONS[idx % GUARANTEE_ICONS.length];
          return (
            <div key={g.code} className="bg-[#07090E] p-4 sm:p-5">
              <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                <span>{`${isSpanish ? "GARANTÍA" : "GUARANTEE"} // ${g.code}`}</span>
                <Icon size={13} aria-hidden="true" className="text-[var(--ai-star)]" />
              </div>
              <p className="mt-2.5 text-sm font-medium text-[var(--text)]">{g.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-strong)]">
                {g.detail}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
