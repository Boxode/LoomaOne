import { describe, expect, it } from "vitest";
import {
  matchesDeletePhrase,
  normalizeDisplayName,
  safeAvatarUrl,
  validateDisplayName,
  validateNewEmail,
  validateNewPassword,
} from "@/features/account/lib/account-validation";
import {
  MFA_MAX_AGE_SECONDS,
  RECENT_LOGIN_MAX_AGE_SECONDS,
  evaluateFreshAuth,
} from "@/features/account/lib/fresh-auth";
import { createRateLimiter } from "@/features/account/lib/rate-limit";
import { isValidTotpCode, normalizeTotpCode } from "@/features/auth";

describe("display name", () => {
  it("normalises whitespace and validates length and characters", () => {
    expect(normalizeDisplayName("  Ana   Sofía \n Morales ")).toBe("Ana Sofía Morales");
    expect(validateDisplayName("A")).toBe("too_short");
    expect(validateDisplayName("x".repeat(61))).toBe("too_long");
    expect(validateDisplayName("<script>alert(1)</script>")).toBe("invalid");
    expect(validateDisplayName("Ana\u202Eevil")).toBe("invalid");
    expect(validateDisplayName("Ana Sofía")).toBe("ok");
  });
});

describe("delete confirmation phrase", () => {
  it("accepts the localised phrase regardless of case and spacing, and nothing else", () => {
    expect(matchesDeletePhrase("delete my account")).toBe(true);
    expect(matchesDeletePhrase("  DELETE   My Account ")).toBe(true);
    expect(matchesDeletePhrase("eliminar mi cuenta")).toBe(true);
    expect(matchesDeletePhrase("delete")).toBe(false);
    expect(matchesDeletePhrase("delete my account now")).toBe(false);
    expect(matchesDeletePhrase(undefined)).toBe(false);
    expect(matchesDeletePhrase(42)).toBe(false);
  });
});

describe("new password and email", () => {
  it("enforces length, strength and difference from the current password", () => {
    expect(validateNewPassword("short1!A")).toBe("too_short");
    expect(validateNewPassword("alllowercaseletters")).toBe("too_weak");
    expect(validateNewPassword("Str0ng&Secret-pass", "Str0ng&Secret-pass")).toBe("same_as_current");
    expect(validateNewPassword("Str0ng&Secret-pass", "old-password")).toBe("ok");
  });

  it("rejects invalid, unchanged or oversized emails", () => {
    expect(validateNewEmail("not-an-email", "a@b.co")).toBe(false);
    expect(validateNewEmail("A@B.co", "a@b.co")).toBe(false);
    expect(validateNewEmail(`${"a".repeat(250)}@b.co`, "a@b.co")).toBe(false);
    expect(validateNewEmail("new@b.co", "a@b.co")).toBe(true);
    expect(validateNewEmail(123, "a@b.co")).toBe(false);
  });
});

describe("avatar URLs", () => {
  it("only allows https images from allow-listed hosts", () => {
    expect(
      safeAvatarUrl("https://abc.supabase.co/storage/v1/object/public/avatars/x/avatar.webp")
    ).not.toBeNull();
    expect(safeAvatarUrl("https://lh3.googleusercontent.com/a/photo")).not.toBeNull();
    expect(safeAvatarUrl("https://avatars.githubusercontent.com/u/1")).not.toBeNull();
    expect(safeAvatarUrl("http://abc.supabase.co/x")).toBeNull();
    expect(safeAvatarUrl("https://evil.example/x.png")).toBeNull();
    expect(safeAvatarUrl("https://supabase.co.evil.example/x")).toBeNull();
    expect(safeAvatarUrl("javascript:alert(1)")).toBeNull();
    expect(safeAvatarUrl(null)).toBeNull();
  });
});

describe("authenticator codes", () => {
  it("accepts six digits with optional spaces or dashes", () => {
    expect(normalizeTotpCode("123 456")).toBe("123456");
    expect(isValidTotpCode("123-456")).toBe(true);
    expect(isValidTotpCode("12345")).toBe(false);
    expect(isValidTotpCode("12345a")).toBe(false);
  });
});

describe("fresh authentication", () => {
  const now = Date.parse("2026-12-18T12:00:00Z");
  const minutesAgo = (m: number) => new Date(now - m * 60_000).toISOString();
  const base = { nowMs: now, mfaEnrolled: false, currentLevel: "aal1", methods: [] };

  it("requires a recent sign-in", () => {
    expect(evaluateFreshAuth({ ...base, lastSignInAt: minutesAgo(5) })).toBe("ok");
    expect(
      evaluateFreshAuth({
        ...base,
        lastSignInAt: minutesAgo(RECENT_LOGIN_MAX_AGE_SECONDS / 60 + 1),
      })
    ).toBe("recent_login_required");
    expect(evaluateFreshAuth({ ...base, lastSignInAt: null })).toBe("recent_login_required");
    expect(evaluateFreshAuth({ ...base, lastSignInAt: "garbage" })).toBe("recent_login_required");
  });

  it("requires a fresh TOTP code when two-step verification is on", () => {
    const enrolled = { ...base, lastSignInAt: minutesAgo(1), mfaEnrolled: true };
    const nowS = now / 1000;
    expect(evaluateFreshAuth({ ...enrolled, currentLevel: "aal1" })).toBe("mfa_required");
    expect(
      evaluateFreshAuth({
        ...enrolled,
        currentLevel: "aal2",
        methods: [{ method: "totp", timestamp: nowS - 60 }],
      })
    ).toBe("ok");
    expect(
      evaluateFreshAuth({
        ...enrolled,
        currentLevel: "aal2",
        methods: [{ method: "totp", timestamp: nowS - MFA_MAX_AGE_SECONDS - 5 }],
      })
    ).toBe("mfa_required");
    expect(
      evaluateFreshAuth({
        ...enrolled,
        currentLevel: "aal2",
        methods: [{ method: "password", timestamp: nowS }],
      })
    ).toBe("mfa_required");
  });
});

describe("rate limiter", () => {
  it("blocks after the limit and recovers after the window", () => {
    const allow = createRateLimiter(2, 1000);
    expect(allow("u", 0)).toBe(true);
    expect(allow("u", 10)).toBe(true);
    expect(allow("u", 20)).toBe(false);
    expect(allow("other", 20)).toBe(true);
    expect(allow("u", 1500)).toBe(true);
  });
});
