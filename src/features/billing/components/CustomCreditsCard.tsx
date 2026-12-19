"use client";

import { useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import {
  CUSTOM_ITEM,
  CUSTOM_MAX_CREDITS,
  CUSTOM_MIN_CREDITS,
  CUSTOM_USD_PER_CREDIT,
  isValidCustomCredits,
} from "../lib/checkout-catalog";
import { CheckoutButton } from "./CheckoutButton";

/** Buy any number of credits: 500 minimum ($5), then $0.01 each. */
export function CustomCreditsCard() {
  const { isSpanish } = useLocale();
  const inputId = useId();
  const [raw, setRaw] = useState(String(CUSTOM_MIN_CREDITS));
  const credits = Number(raw);
  const valid = raw.trim() !== "" && isValidCustomCredits(credits);
  const locale = isSpanish ? "es-MX" : "en-US";
  const total = valid ? (credits * CUSTOM_USD_PER_CREDIT).toFixed(2) : "";

  return (
    <div className="mt-4 flex flex-col gap-4 rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] p-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-[44ch]">
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-(--muted)">
          {isSpanish ? "TOP-UP // A TU MEDIDA" : "TOP-UP // CUSTOM"}
        </span>
        <h3 className="mt-2 font-serif text-[1.45rem] leading-none text-(--text)">
          {isSpanish ? "Elige tus créditos" : "Pick your credits"}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-(--muted-strong)">
          {isSpanish
            ? `Mínimo ${CUSTOM_MIN_CREDITS} créditos por $5 USD y de ahí los que quieras (hasta ${CUSTOM_MAX_CREDITS.toLocaleString(locale)}). $0.01 por crédito, sin caducidad.`
            : `${CUSTOM_MIN_CREDITS} credits minimum for $5 USD, then as many as you like (up to ${CUSTOM_MAX_CREDITS.toLocaleString(locale)}). $0.01 per credit, never expires.`}
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:w-76">
        <label
          htmlFor={inputId}
          className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-(--muted)"
        >
          {isSpanish ? "Créditos" : "Credits"}
        </label>
        <input
          id={inputId}
          type="number"
          inputMode="numeric"
          min={CUSTOM_MIN_CREDITS}
          max={CUSTOM_MAX_CREDITS}
          step={50}
          value={raw}
          onChange={(event) => setRaw(event.target.value)}
          aria-invalid={!valid}
          className="h-10 rounded-[3px] border border-[rgba(237,239,245,0.22)] bg-[#0E1118] px-3 font-mono text-sm text-(--text) tabular-nums outline-none focus:border-(--ai-star)"
        />
        <p className="font-mono text-[0.62rem] text-[#6EE7B7]" aria-live="polite">
          {valid
            ? `${credits.toLocaleString(locale)} cr = $${total} USD`
            : isSpanish
              ? `Entre ${CUSTOM_MIN_CREDITS} y ${CUSTOM_MAX_CREDITS.toLocaleString(locale)} créditos`
              : `Between ${CUSTOM_MIN_CREDITS} and ${CUSTOM_MAX_CREDITS.toLocaleString(locale)} credits`}
        </p>
        <CheckoutButton
          item={CUSTOM_ITEM}
          credits={valid ? credits : undefined}
          disabled={!valid}
          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[3px] border border-[rgba(237,239,245,0.18)] bg-[#0E1118] font-mono text-[0.66rem] uppercase tracking-[0.08em] text-(--text) transition-colors hover:border-(--ai-star) hover:text-(--ai-star) disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>{isSpanish ? "Comprar créditos" : "Buy credits"}</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </CheckoutButton>
      </div>
    </div>
  );
}
