import { evaluatePasswordStrength, isValidEmail } from "@/features/auth/lib/auth.helpers";
import { MIN_PASSWORD_LENGTH } from "@/features/auth/lib/auth.constants";

export const DISPLAY_NAME_MIN = 2;
export const DISPLAY_NAME_MAX = 60;
export const AVATAR_MAX_INPUT_BYTES = 5 * 1024 * 1024;
export const AVATAR_OUTPUT_SIZE = 256;

/** Phrases accepted to confirm account deletion (the dialog shows the one for the UI language). */
export const DELETE_CONFIRM_PHRASES = ["delete my account", "eliminar mi cuenta"] as const;

const CONTROL_CHARS = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/;
const MARKUP_CHARS = /[<>]/;

export type DisplayNameVerdict = "ok" | "too_short" | "too_long" | "invalid";

/** Collapses whitespace and applies Unicode NFC so equal names compare equal. */
export function normalizeDisplayName(raw: string): string {
  return raw.normalize("NFC").replace(/\s+/g, " ").trim();
}

export function validateDisplayName(raw: string): DisplayNameVerdict {
  const name = normalizeDisplayName(raw);
  if (CONTROL_CHARS.test(name) || MARKUP_CHARS.test(name)) return "invalid";
  if ([...name].length < DISPLAY_NAME_MIN) return "too_short";
  if ([...name].length > DISPLAY_NAME_MAX) return "too_long";
  return "ok";
}

/** Lower-cases, strips accents and collapses spaces so "Suscripción" and "suscripcion" match. */
function fold(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function matchesAny(input: unknown, phrases: readonly string[]): boolean {
  if (typeof input !== "string" || input.length > 120) return false;
  const value = fold(input);
  return phrases.some((phrase) => fold(phrase) === value);
}

export const PAUSE_CONFIRM_PHRASES = ["pause my subscription", "pausar mi suscripción"] as const;

export function matchesDeletePhrase(input: unknown): boolean {
  return matchesAny(input, DELETE_CONFIRM_PHRASES);
}

export function matchesPausePhrase(input: unknown): boolean {
  return matchesAny(input, PAUSE_CONFIRM_PHRASES);
}

export type NewPasswordVerdict = "ok" | "too_short" | "too_weak" | "same_as_current";

export function validateNewPassword(next: string, current?: string): NewPasswordVerdict {
  if (next.length < MIN_PASSWORD_LENGTH) return "too_short";
  if (next.length > 256) return "too_weak";
  if (current !== undefined && next === current) return "same_as_current";
  if (evaluatePasswordStrength(next) < 3) return "too_weak";
  return "ok";
}

export function validateNewEmail(raw: unknown, currentEmail?: string | null): boolean {
  if (typeof raw !== "string" || raw.length > 254) return false;
  if (!isValidEmail(raw)) return false;
  return raw.trim().toLowerCase() !== (currentEmail ?? "").toLowerCase();
}

const AVATAR_HOSTS = ["lh3.googleusercontent.com", "avatars.githubusercontent.com"];

/** Only render avatars from hosts our CSP allows; anything else (including `javascript:`) is dropped. */
export function safeAvatarUrl(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 2048) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase();
    if (host.endsWith(".supabase.co") || AVATAR_HOSTS.includes(host)) return url.toString();
    return null;
  } catch {
    return null;
  }
}
