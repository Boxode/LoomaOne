"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { getAccountCopy } from "../content/account.copy";
import type { BillingState } from "../hooks/useBilling";
import { useFreshAuth } from "../hooks/useFreshAuth";
import { postJson } from "../lib/api-client";
import { matchesPausePhrase } from "../lib/account-validation";
import type { AccountProfile } from "../server/account-context";
import { AccountCard, BUTTON_GHOST, BUTTON_PRIMARY } from "./AccountCard";
import { Notice } from "./Notice";
import { SensitiveDialog } from "./SensitiveDialog";

/** Plan, renewal date and pause/resume, backed by Polar through `/api/account/subscription`. */
export function SubscriptionSection({
  profile,
  billing,
}: {
  profile: AccountProfile;
  billing: BillingState;
}) {
  const { isSpanish } = useLocale();
  const copy = getAccountCopy(isSpanish);
  const fresh = useFreshAuth(profile.factors);
  const { load, refresh } = billing;
  const [dialog, setDialog] = useState<"pause" | "resume" | null>(null);

  const dateFormat = new Intl.DateTimeFormat(isSpanish ? "es-MX" : "en", { dateStyle: "long" });
  const formatDate = (value: string | null) => (value ? dateFormat.format(new Date(value)) : "—");

  async function runAction(action: "pause" | "resume") {
    const body =
      action === "pause" ? { action, confirmation: copy.subscription.pausePhrase } : { action };
    const result = await postJson("/api/account/subscription", body);
    if (!result.ok) {
      const failure = fresh.describeFailure(result, {
        not_allowed: copy.subscription.notAllowed,
        payment_failed: copy.subscription.paymentFailed,
        conflict: copy.subscription.conflict,
        no_subscription: copy.subscription.none,
      });
      return { error: failure.message, reauth: failure.reauth };
    }
    setDialog(null);
    await refresh();
    return null;
  }

  let content: React.ReactNode;
  let badge: { label: string; tone: "good" | "warn" | "neutral" } | undefined;

  if (load.kind === "loading") {
    content = (
      <p role="status" className="font-mono text-xs text-(--muted)">
        {copy.subscription.loading}
      </p>
    );
  } else if (load.kind === "failed") {
    content = (
      <div className="space-y-4">
        <Notice kind="error">{copy.subscription.loadFailed}</Notice>
        <button type="button" onClick={() => void refresh()} className={BUTTON_GHOST}>
          {copy.subscription.retry}
        </button>
      </div>
    );
  } else if (load.data.status === "not_configured") {
    content = <Notice kind="info">{copy.subscription.notConfigured}</Notice>;
  } else if (load.data.status === "none") {
    content = (
      <div className="space-y-4">
        <Notice kind="info">{copy.subscription.none}</Notice>
        <Link href="/pricing" className={BUTTON_PRIMARY}>
          {copy.subscription.plans}
        </Link>
      </div>
    );
  } else {
    const { summary, portalUrl } = load.data;
    badge = {
      label: copy.subscription.state[summary.state],
      tone: summary.state === "active" || summary.state === "trialing" ? "good" : "warn",
    };
    content = (
      <div className="space-y-5">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted-strong)">
              {copy.subscription.plan}
            </dt>
            <dd className="mt-1 text-(--text)">{summary.planName}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted-strong)">
              {summary.cancelAtPeriodEnd ? copy.subscription.endsOn : copy.subscription.renews}
            </dt>
            <dd className="mt-1 text-(--text)">{formatDate(summary.currentPeriodEnd)}</dd>
          </div>
        </dl>

        {summary.state === "paused" && (
          <Notice kind="info">
            {copy.subscription.pausedSince}{" "}
            {summary.resumesAt && copy.subscription.resumesOn(formatDate(summary.resumesAt))}
          </Notice>
        )}
        {summary.pauseScheduled && summary.state !== "paused" && (
          <Notice kind="info">
            {copy.subscription.pauseScheduled(formatDate(summary.currentPeriodEnd))}
          </Notice>
        )}
        {summary.cancelAtPeriodEnd && (
          <Notice kind="info">{copy.subscription.cancelScheduled}</Notice>
        )}
        {summary.state === "past_due" && <Notice kind="error">{copy.subscription.pastDue}</Notice>}

        <div className="flex flex-wrap gap-2.5">
          {summary.canPause && (
            <button type="button" onClick={() => setDialog("pause")} className={BUTTON_GHOST}>
              {copy.subscription.pause}
            </button>
          )}
          {summary.canResume && (
            <button type="button" onClick={() => setDialog("resume")} className={BUTTON_PRIMARY}>
              {summary.state === "paused"
                ? copy.subscription.resume
                : copy.subscription.resumeScheduled}
            </button>
          )}
          {portalUrl && (
            <a href={portalUrl} target="_blank" rel="noopener noreferrer" className={BUTTON_GHOST}>
              {copy.subscription.manage}
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <AccountCard
      id="subscription"
      title={copy.subscription.title}
      description={copy.subscription.description}
      badge={badge}
    >
      {content}

      <SensitiveDialog
        open={dialog === "pause"}
        onClose={() => setDialog(null)}
        title={copy.subscription.pauseTitle}
        body={copy.subscription.pauseBody}
        confirmLabel={copy.subscription.pauseConfirm}
        tone="danger"
        factors={profile.factors}
        phrase={{
          hint: copy.danger.typeToConfirm(copy.subscription.pausePhrase),
          matches: matchesPausePhrase,
        }}
        onConfirm={() => runAction("pause")}
      />
      <SensitiveDialog
        open={dialog === "resume"}
        onClose={() => setDialog(null)}
        title={copy.subscription.resumeTitle}
        body={copy.subscription.resumeBody}
        confirmLabel={copy.subscription.resumeConfirm}
        factors={profile.factors}
        onConfirm={() => runAction("resume")}
      />
    </AccountCard>
  );
}
