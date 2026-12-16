import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { PricingContent } from "@/features/landing/content";
import { cn } from "@/shared/lib/utils";
import { LoomaStar } from "@/shared/ui";
import { PricingBillingShell } from "./PricingBillingShell";

interface PricingSectionProps {
  content: PricingContent;
}

/**
 * Section 7: Pricing tiers (Gratis / Pro / Equipo) — 2026 Swiss Architectural ledger matrix.
 * Stays 100% Server-rendered, switching monthly/annual pricing cleanly via group-data-[billing].
 */
export function PricingSection({ content }: PricingSectionProps) {
  return (
    <section
      id="precios"
      data-billing="annual"
      aria-labelledby="pricing-heading"
      className="group/pricing relative z-[var(--z-content)] scroll-mt-20 border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] py-20 sm:py-28"
    >
      {/* Subtle architectural drafting grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        }}
      />

      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {/* Top Coordinate Telemetry Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.14em]">
            <span className="inline-block h-2 w-2 bg-[var(--ai-star)]" aria-hidden="true" />
            <span className="text-[var(--ai-star)]">{content.telemetry}</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--muted)]">
            <span>{"LICENCIAS // WEB + WINDOWS"}</span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-[rgba(237,239,245,0.16)] sm:inline-block"
            />
            <span className="hidden text-[var(--muted-strong)] sm:inline">
              CRÉDITOS COMPARTIDOS
            </span>
          </div>
        </div>

        {/* Asymmetric Editorial Header + Ruled Billing Switch Rack */}
        <div className="relative grid gap-8 border-b border-[rgba(237,239,245,0.14)] pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 left-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 right-0 font-mono text-[0.68rem] text-[rgba(237,239,245,0.34)]"
          >
            +
          </span>

          <div>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
              {"PLANES // ESTRUCTURA CLARA"}
            </p>
            <h2
              id="pricing-heading"
              className="mt-3 font-serif text-[2.4rem] leading-[0.98] tracking-[-0.025em] text-[var(--text)] sm:text-[3.45rem]"
            >
              {content.heading}
            </h2>
            <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-[var(--muted-strong)]">
              {content.subheadline}
            </p>
          </div>

          <PricingBillingShell
            billingMonthly={content.billingMonthly}
            billingAnnual={content.billingAnnual}
          />
        </div>

        {/* Unified 3-Column Hairline Pricing Matrix */}
        <div className="mt-10 overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/95 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.95)]">
          <div className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.14)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {content.tiers.map((tier, idx) => (
              <div
                key={tier.id}
                style={tier.highlighted ? { boxShadow: "inset 0 2px 0 #FFF4E0" } : undefined}
                className={cn(
                  "flex flex-col justify-between p-6 sm:p-7",
                  tier.highlighted ? "bg-[#0C0F17]" : "bg-[#080A0F]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)] tabular-nums">
                      {`0${idx + 1} // PLAN`}
                    </span>
                    {tier.badge && (
                      <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[rgba(255,244,224,0.4)] bg-[rgba(255,244,224,0.1)] px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[var(--ai-star)]">
                        <LoomaStar size={10} glow={false} />
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-serif text-[2.15rem] leading-none text-[var(--text)]">
                    {tier.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-strong)]">
                    {tier.description}
                  </p>

                  {/* Price Band */}
                  <div className="mt-6 flex items-baseline gap-2 border-y border-[rgba(237,239,245,0.12)] py-4">
                    <span className="font-mono text-2xl font-semibold tracking-tight text-[var(--text)] tabular-nums">
                      <span className="group-data-[billing=monthly]/pricing:hidden">
                        {tier.annualLabel}
                      </span>
                      <span className="hidden group-data-[billing=monthly]/pricing:inline">
                        {tier.monthlyLabel}
                      </span>
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      /{" "}
                      <span className="group-data-[billing=monthly]/pricing:hidden">
                        {content.annualHint.toLowerCase()}
                      </span>
                      <span className="hidden group-data-[billing=monthly]/pricing:inline">
                        mes
                      </span>
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-[var(--ai-star)]">
                    {tier.creditsNote}
                  </p>

                  <ul className="mt-4 divide-y divide-[rgba(237,239,245,0.07)] border-t border-[rgba(237,239,245,0.07)] text-sm text-[var(--muted-strong)]">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 py-2.5">
                        <Check
                          size={14}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[var(--ai-star)]"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href={tier.id === "gratis" ? "/#hero" : "/pricing"}
                    className={cn(
                      "inline-flex h-11 w-full items-center justify-center gap-2 rounded-[3px] font-mono text-xs uppercase tracking-[0.08em] transition-all",
                      tier.highlighted
                        ? "border border-[#FFF4E0] bg-[#FFF4E0] font-semibold text-[#05060A] shadow-[3px_3px_0_rgba(255,244,224,0.24)] hover:-translate-y-0.5 active:translate-y-0"
                        : "border border-[rgba(237,239,245,0.2)] bg-[#0E1118] text-[var(--text)] hover:border-[var(--ai-star)] hover:text-[var(--ai-star)]"
                    )}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Credits Policy Ledger Strip */}
          <div className="flex flex-col justify-between gap-3 border-t border-[rgba(237,239,245,0.14)] bg-[#06070B] px-5 py-3.5 font-mono text-[0.68rem] leading-relaxed text-[var(--muted)] sm:flex-row sm:items-center sm:px-7">
            <p>
              <span className="mr-2 text-[var(--ai-star)]">{"POLÍTICA //"}</span>
              {content.creditsExplainer}
            </p>
            <Link
              href="/pricing"
              className="inline-flex shrink-0 items-center gap-1.5 text-[var(--ai-star)] underline-offset-4 transition-colors hover:text-[#FFF9ED] hover:underline"
            >
              <span>Ver planes, modelos Imagen/Video y recargas</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
