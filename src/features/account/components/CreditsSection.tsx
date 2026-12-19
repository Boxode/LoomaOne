"use client";

import Link from "next/link";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { getAccountCopy } from "../content/account.copy";
import type { BillingState } from "../hooks/useBilling";
import { AccountCard, BUTTON_GHOST, BUTTON_PRIMARY } from "./AccountCard";
import { Notice } from "./Notice";

/**
 * AI credit balance, independent of any subscription: it also covers people who only bought
 * packs or custom amounts. The number comes from Polar's meter for the signed-in user.
 */
export function CreditsSection({ billing }: { billing: BillingState }) {
  const { isSpanish } = useLocale();
  const copy = getAccountCopy(isSpanish).credits;
  const { load, refresh } = billing;

  let body: React.ReactNode;
  if (load.kind === "loading") {
    body = (
      <p role="status" className="font-mono text-xs text-(--muted)">
        {copy.loading}
      </p>
    );
  } else if (load.kind === "failed") {
    body = (
      <div className="space-y-4">
        <Notice kind="error">{copy.loadFailed}</Notice>
        <button type="button" onClick={() => void refresh()} className={BUTTON_GHOST}>
          {copy.retry}
        </button>
      </div>
    );
  } else if (load.data.status === "not_configured") {
    body = <Notice kind="info">{copy.notConfigured}</Notice>;
  } else if (load.data.credits === null) {
    body = <Notice kind="info">{copy.unavailable}</Notice>;
  } else {
    const credits = load.data.credits;
    body = (
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted-strong)">
            {copy.balance}
          </p>
          <p className="mt-1 font-serif text-5xl leading-none text-(--ai-star) tabular-nums">
            {new Intl.NumberFormat(isSpanish ? "es-MX" : "en-US").format(credits)}
          </p>
          {credits === 0 && <p className="mt-3 text-sm text-(--muted-strong)">{copy.empty}</p>}
        </div>
        <Link href="/pricing#top-ups" className={BUTTON_PRIMARY}>
          {copy.buy}
        </Link>
      </div>
    );
  }

  return (
    <AccountCard id="credits" title={copy.title} description={copy.description}>
      {body}
    </AccountCard>
  );
}
