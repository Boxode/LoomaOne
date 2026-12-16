"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { getPricingContent, type ModelCategory } from "@/features/pricing/content/pricing";
import { PricingCreditCatalog } from "./PricingCreditCatalog";
import { PricingPacksAndByok } from "./PricingPacksAndByok";
import { PricingPlansGrid } from "./PricingPlansGrid";
import type { EstimatorPlanId } from "./pricing.helpers";

export function PricingPageExperience() {
  const { locale, isSpanish } = useLocale();
  const { coreOpenSourcePerks: perks } = getPricingContent(locale);
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");
  const [activeCategory, setActiveCategory] = useState<ModelCategory>("all");
  const [estimatorPlan, setEstimatorPlan] = useState<EstimatorPlanId>("pro");

  return (
    <main
      id="main-content"
      className="relative z-[var(--z-content)] flex-1 overflow-x-clip bg-[#05060A] text-[#EDEFF5]"
    >
      {/* 72px Architectural Blueprint Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Top Architectural Coordinate Strip */}
      <div className="mx-auto max-w-[1260px] px-4 pt-24 sm:px-8 sm:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] sm:px-4">
          <Link
            href="/#hero"
            className="inline-flex items-center gap-2 text-[var(--muted-strong)] transition-colors hover:text-[var(--ai-star)]"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>{isSpanish ? "Volver a Looma One" : "Back to Looma One"}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#6EE7B7]">
              <span className="h-1.5 w-1.5 bg-[#10B981]" aria-hidden="true" />
              {isSpanish
                ? "OFERTA ANUAL // -20% EN TODOS LOS PLANES"
                : "ANNUAL OFFER // 20% OFF ALL PLANS"}
            </span>
            <span className="hidden text-[rgba(237,239,245,0.22)] sm:inline">/</span>
            <span className="hidden text-[var(--ai-star)] sm:inline">
              SUITE CORE + LOOMA STUDIO
            </span>
          </div>
        </div>
      </div>

      {/* Editorial Hero Header + Technical Spec Box */}
      <section className="mx-auto max-w-[1260px] px-4 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
              {isSpanish ? "01 // PRECIOS, MODELOS Y CRÉDITOS" : "01 // PRICING, MODELS & CREDITS"}
            </p>
            <h1 className="mt-3 font-serif text-[2.65rem] leading-[0.98] tracking-[-0.025em] text-[var(--text)] sm:text-[3.9rem]">
              {isSpanish ? "Crea e integra " : "Create and ship "}
              <span className="italic" style={{ color: "var(--ai-star)" }}>
                {isSpanish ? "sin límites." : "without limits."}
              </span>
            </h1>
            <p className="mt-5 max-w-[58ch] text-[0.98rem] leading-relaxed text-[var(--muted-strong)] sm:text-[1.06rem]">
              {isSpanish ? (
                <>
                  La suite Looma One (Docs, Sheets, Slides y Windows offline) es gratuita y de
                  código abierto para siempre. Suscríbete únicamente para usar cómputo en la nube en
                  modelos de{" "}
                  <strong className="font-medium text-[var(--text)]">
                    imagen IA, video IA y edición fotográfica
                  </strong>{" "}
                  dentro de Looma Studio—o trae tus propias API keys sin costo.
                </>
              ) : (
                <>
                  The Looma One suite (Docs, Sheets, Slides, and offline desktop) is free and open
                  source forever. Subscribe only for cloud compute across{" "}
                  <strong className="font-medium text-[var(--text)]">
                    AI image, AI video, and photo editing
                  </strong>{" "}
                  models inside Looma Studio—or bring your own API keys at zero cost.
                </>
              )}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F]/95">
              <div className="border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--ai-star)]">
                {isSpanish
                  ? "ESPECIFICACIÓN DEL SISTEMA DE CRÉDITOS"
                  : "CREDIT SYSTEM SPECIFICATION"}
              </div>
              <div className="divide-y divide-[rgba(237,239,245,0.1)]">
                <div className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-[0.68rem]">
                  <span className="uppercase tracking-[0.12em] text-[var(--muted)]">
                    {isSpanish ? "Suite Base & Windows" : "Core Suite & Desktop"}
                  </span>
                  <span className="text-right text-[#6EE7B7]">
                    {isSpanish ? "$0 · Código abierto" : "$0 · Open Source"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-[0.68rem]">
                  <span className="uppercase tracking-[0.12em] text-[var(--muted)]">
                    {isSpanish ? "Fondo de créditos" : "Credit pool"}
                  </span>
                  <span className="text-right text-[var(--text)]">
                    {isSpanish ? "Compartido Studio + Suite" : "Shared Studio + Suite"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-[0.68rem]">
                  <span className="uppercase tracking-[0.12em] text-[var(--muted)]">
                    {isSpanish ? "Fallos de generación" : "Failed generations"}
                  </span>
                  <span className="text-right text-[var(--text)]">
                    {isSpanish ? "Reembolso automático 100%" : "100% automatic refund"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-[0.68rem]">
                  <span className="uppercase tracking-[0.12em] text-[var(--muted)]">
                    {isSpanish ? "Divisa y recargas" : "Currency & top-ups"}
                  </span>
                  <span className="text-right text-[var(--ai-star)]">
                    {isSpanish ? "USD · Packs sin caducidad" : "USD · Non-expiring packs"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Open Source Foundation Bar */}
      <section className="mx-auto max-w-[1260px] px-4 pb-10 sm:px-8">
        <div className="overflow-hidden rounded-[6px] border border-[rgba(16,185,129,0.34)] bg-[#070B0E]">
          <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-6 lg:grid-cols-[1.1fr_1.4fr_auto]">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#6EE7B7]">
                <span className="h-2 w-2 bg-[#10B981]" aria-hidden="true" />
                {isSpanish
                  ? "00 // LOOMA CORE · GRATIS PARA SIEMPRE ($0)"
                  : "00 // LOOMA CORE · FREE FOREVER ($0)"}
              </div>
              <h2 className="mt-2 font-serif text-[1.65rem] leading-tight text-[var(--text)]">
                {isSpanish
                  ? "La suite ofimática no cuesta ni exige tarjeta."
                  : "The office suite costs $0 and never requires a card."}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-strong)]">
                {isSpanish
                  ? "Pensada para ser tuya siempre: abre y guarda en local, enlaza proyectos y trabaja sin internet sin pagar mensualidades."
                  : "Built to stay yours forever: open and save locally, link projects, and work completely offline with zero monthly fees."}
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-2.5 text-xs leading-relaxed text-[var(--muted-strong)] sm:grid-cols-2">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-2 rounded-[4px] border border-[rgba(237,239,245,0.1)] bg-[#05070B] px-3 py-2.5"
                >
                  <Check size={13} aria-hidden="true" className="mt-0.5 shrink-0 text-[#10B981]" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col items-stretch gap-2 lg:items-end">
              <Link
                href="/#hero"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[3px] border border-[rgba(16,185,129,0.45)] bg-[rgba(16,185,129,0.12)] px-4 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.09em] whitespace-nowrap text-[#6EE7B7] transition-colors hover:bg-[rgba(16,185,129,0.2)]"
              >
                <span>{isSpanish ? "Abrir suite gratis" : "Open suite free"}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
              <span className="text-center font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[var(--muted)] lg:text-right">
                {isSpanish ? "Incluye 100 cr iniciales" : "Includes 100 starter credits"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <PricingPlansGrid billing={billing} onBillingChange={setBilling} />

      <PricingCreditCatalog
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        estimatorPlan={estimatorPlan}
        onEstimatorPlanChange={setEstimatorPlan}
      />

      <PricingPacksAndByok />
    </main>
  );
}
