"use client";

import Link from "next/link";
import { ArrowUpRight, Cpu } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { CheckoutButton } from "@/features/billing/components/CheckoutButton";
import { CustomCreditsCard } from "@/features/billing/components/CustomCreditsCard";
import type { PackId } from "@/features/billing/lib/checkout-catalog";
import { getPricingContent } from "@/features/pricing/content/pricing";

export function PricingPacksAndByok() {
  const { locale, isSpanish } = useLocale();
  const { creditPacks, shortFaq } = getPricingContent(locale);
  return (
    <section
      id="top-ups"
      className="scroll-mt-24 border-t border-[rgba(237,239,245,0.14)] bg-[#05060A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Top-Ups */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-(--ai-star)">
              {isSpanish ? "04 // PAQUETES ÚNICOS DE RECARGA" : "04 // ONE-TIME TOP-UP PACKS"}
            </p>
            <h2 className="mt-2 font-serif text-[2rem] leading-tight text-(--text) sm:text-[2.45rem]">
              {isSpanish
                ? "Recargas sueltas que nunca caducan."
                : "One-time top-ups that never expire."}
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-(--muted-strong)">
              {isSpanish
                ? "¿Un pico de producción puntual? Añade créditos sin cambiar tu suscripción ni perder saldo al final del mes."
                : "Need extra capacity for a sprint? Add credits without changing your plan or losing unused balance at month end."}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[rgba(237,239,245,0.14)] sm:grid-cols-3">
              {creditPacks.map((pack) => (
                <div key={pack.id} className="flex flex-col justify-between bg-[#080A0F] p-5">
                  <div>
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-(--muted)">
                      {pack.code}
                    </span>
                    <h3 className="mt-2 font-serif text-[1.45rem] leading-none text-(--text)">
                      {pack.name}
                    </h3>
                    <div className="mt-4 flex items-baseline justify-between border-y border-[rgba(237,239,245,0.1)] py-3 font-mono">
                      <span className="text-xl font-semibold text-(--text) tabular-nums">
                        {pack.priceUsd}
                      </span>
                      <span className="text-xs text-(--ai-star) tabular-nums">
                        {`+${pack.credits.toLocaleString(isSpanish ? "es-MX" : "en-US")} cr`}
                      </span>
                    </div>
                    <p className="mt-2.5 font-mono text-[0.6rem] text-[#6EE7B7]">{pack.unitRate}</p>
                    <p className="mt-2 text-xs leading-relaxed text-(--muted-strong)">
                      {pack.highlight}
                    </p>
                  </div>

                  <CheckoutButton
                    item={pack.id as PackId}
                    className="mt-5 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.18)] bg-[#0E1118] font-mono text-[0.66rem] uppercase tracking-[0.08em] text-(--text) transition-colors hover:border-(--ai-star) hover:text-(--ai-star)"
                  >
                    <span>{isSpanish ? "Comprar paquete" : "Buy pack"}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </CheckoutButton>
                </div>
              ))}
            </div>
            <CustomCreditsCard />
          </div>

          {/* BYOK & Short Billing FAQ */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-[6px] border border-[rgba(129,140,248,0.34)] bg-[#080A11] p-5 sm:p-6">
              <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#A5B4FC]">
                <span>
                  {isSpanish
                    ? "OPCIÓN SIN SUSCRIPCIÓN // BYOK & LOCAL"
                    : "NO SUBSCRIPTION OPTION // BYOK & LOCAL"}
                </span>
                <Cpu size={14} aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-serif text-[1.65rem] leading-tight text-(--text)">
                {isSpanish
                  ? "Usa tus propias llaves API o cómputo local en Windows."
                  : "Bring your own API keys or run local AI on desktop."}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-(--muted-strong)">
                {isSpanish
                  ? "Si ya pagas claves en OpenAI, Google Gemini, FAL o ejecutas inferencia local en tu PC, puedes conectarlas directamente en Looma One y trabajar gratis sin pasar por nuestros créditos. Suscribirte acelera el proyecto y simplifica la gestión de todos los motores desde una sola bolsa."
                  : "If you already have keys for OpenAI, Google Gemini, Anthropic Claude, or run local inference on your machine, connect them directly in Looma One and work for $0 without touching our credits."}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.18)] bg-[#0C0F18] px-3 py-2 font-mono text-[0.64rem] uppercase tracking-[0.08em] text-(--text) transition-colors hover:border-(--ai-star) hover:text-(--ai-star)"
                >
                  <span>{isSpanish ? "Ver FAQ completo" : "Read full FAQ"}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(129,140,248,0.4)] bg-[rgba(129,140,248,0.12)] px-3 py-2 font-mono text-[0.64rem] uppercase tracking-[0.08em] text-[#C7D2FE] transition-colors hover:bg-[rgba(129,140,248,0.2)]"
                >
                  <span>{isSpanish ? "Dudas en Discord" : "Ask on Discord"}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[rgba(237,239,245,0.1)] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.14)] bg-[#080A0F]">
              {shortFaq.map((faq) => (
                <div key={faq.question} className="p-4">
                  <p className="text-xs font-medium text-(--text)">{faq.question}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-(--muted-strong)">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
