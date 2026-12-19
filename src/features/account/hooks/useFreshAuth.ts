"use client";

import { useRouter } from "next/navigation";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { isValidTotpCode } from "@/features/auth/lib/auth.helpers";
import { verifyTotpCode, type TotpFactor } from "@/features/auth/lib/mfa";
import { createSupabaseBrowserClient } from "@/features/auth/lib/supabase-browser";
import { getAccountCopy } from "../content/account.copy";
import type { ApiResult } from "../lib/api-client";

/**
 * Helpers for sensitive actions: collect a fresh authenticator code when the account has 2FA,
 * translate server error codes into messages, and send the user to sign in again when the
 * server says their sign-in is no longer recent.
 */
export function useFreshAuth(factors: TotpFactor[]) {
  const { isSpanish } = useLocale();
  const router = useRouter();
  const copy = getAccountCopy(isSpanish);
  const needsCode = factors.length > 0;

  /** Returns an error message, or `null` when the code was accepted (or none is needed). */
  async function confirmCode(code: string, factorId?: string): Promise<string | null> {
    if (!needsCode) return null;
    if (!isValidTotpCode(code)) return copy.common.codeInvalid;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return copy.common.generic;
    const ok = await verifyTotpCode(supabase, factorId ?? factors[0].id, code);
    return ok ? null : copy.common.codeWrong;
  }

  async function signInAgain(returnTo = "/account") {
    const supabase = createSupabaseBrowserClient();
    await supabase?.auth.signOut();
    window.location.assign(
      new URL(`/login?next=${encodeURIComponent(returnTo)}`, window.location.origin).toString()
    );
  }

  /** Maps a failed API result to a user-facing message; `reauth` asks the UI to offer sign-in. */
  function describeFailure(
    result: ApiResult,
    overrides: Record<string, string> = {}
  ): { message: string; reauth: boolean } {
    const code = result.code ?? "";
    if (code === "recent_login_required") return { message: copy.common.reauth, reauth: true };
    if (code === "too_many_attempts") return { message: copy.common.tooMany, reauth: false };
    if (code === "mfa_required") return { message: copy.common.codeWrong, reauth: false };
    return { message: overrides[code] ?? copy.common.generic, reauth: false };
  }

  return { copy, isSpanish, needsCode, confirmCode, signInAgain, describeFailure, router };
}
