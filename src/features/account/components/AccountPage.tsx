"use client";

import Link from "next/link";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { BlueprintBackdrop, EditorialHero } from "@/shared/layout/editorial";
import { getAccountCopy } from "../content/account.copy";
import { useBilling } from "../hooks/useBilling";
import type { AccountProfile } from "../server/account-context";
import { CreditsSection } from "./CreditsSection";
import { DangerZoneSection } from "./DangerZoneSection";
import { EmailSection } from "./EmailSection";
import { MfaSection } from "./MfaSection";
import { Notice } from "./Notice";
import { PasswordSection } from "./PasswordSection";
import { ProfileSection } from "./ProfileSection";
import { SessionsSection } from "./SessionsSection";
import { SubscriptionSection } from "./SubscriptionSection";

interface AccountPageProps {
  /** `null` when Supabase is not configured in this environment. */
  profile: AccountProfile | null;
}

export function AccountPage({ profile }: AccountPageProps) {
  const { isSpanish } = useLocale();
  const copy = getAccountCopy(isSpanish);
  const billing = useBilling();

  const nav = [
    { href: "#profile", label: copy.nav.profile },
    { href: "#two-step", label: copy.nav.security },
    { href: "#credits", label: copy.nav.credits },
    { href: "#subscription", label: copy.nav.subscription },
    { href: "#danger", label: copy.nav.danger },
  ];

  return (
    <main
      id="main-content"
      className="relative z-(--z-content) flex-1 overflow-x-clip bg-[#07080B] pt-20 text-[#EDEFF5]"
    >
      <BlueprintBackdrop />
      <EditorialHero
        eyebrow={copy.eyebrow}
        headline={copy.title}
        headlineAccent={copy.titleAccent}
        lead={copy.lead}
        metaSpecs={
          profile
            ? [
                { label: isSpanish ? "Cuenta" : "Account", value: profile.email },
                {
                  label: isSpanish ? "Verificación en dos pasos" : "Two-step verification",
                  value: profile.factors.length > 0 ? copy.mfa.on : copy.mfa.off,
                },
              ]
            : undefined
        }
      />

      <div className="mx-auto max-w-315 px-4 pb-20 sm:px-8">
        {!profile ? (
          <Notice kind="info">{copy.unconfigured}</Notice>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[13rem_1fr]">
            <nav aria-label="Account sections" className="lg:sticky lg:top-28 lg:self-start">
              <ul className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-0 lg:border-l lg:border-[rgba(237,239,245,0.14)]">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block whitespace-nowrap px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-(--muted-strong) transition-colors hover:text-(--ai-star) lg:px-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-6">
              <ProfileSection profile={profile} />
              <MfaSection profile={profile} />
              <PasswordSection profile={profile} />
              <EmailSection profile={profile} />
              <SessionsSection profile={profile} />
              <CreditsSection billing={billing} />
              <SubscriptionSection profile={profile} billing={billing} />
              <DangerZoneSection profile={profile} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
