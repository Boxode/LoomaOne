export type PasswordStrengthLevel = 0 | 1 | 2 | 3 | 4;

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

/**
 * Evaluates password entropy heuristics (length >= 12, mixed case, digits, symbols).
 */
export function evaluatePasswordStrength(password: string): PasswordStrengthLevel {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.min(4, score) as PasswordStrengthLevel;
}

/** Strips spaces/dashes a user may type or paste from an authenticator app ("123 456"). */
export function normalizeTotpCode(raw: string): string {
  return raw.replace(/[\s-]/g, "");
}

/** TOTP codes from authenticator apps are exactly six digits. */
export function isValidTotpCode(raw: string): boolean {
  return /^\d{6}$/.test(normalizeTotpCode(raw));
}
