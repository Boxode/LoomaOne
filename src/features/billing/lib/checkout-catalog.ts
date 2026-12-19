export const PLAN_IDS = ["basico", "pro", "max"] as const;
export const PACK_IDS = ["pack-500", "pack-2000", "pack-5000"] as const;
export const INTERVALS = ["monthly", "annual"] as const;

export type PlanId = (typeof PLAN_IDS)[number];
export type PackId = (typeof PACK_IDS)[number];
export type Interval = (typeof INTERVALS)[number];
export const CUSTOM_ITEM = "credits-custom";
export const CUSTOM_MIN_CREDITS = 500;
export const CUSTOM_MAX_CREDITS = 100_000;
/** $0.01 per credit, so 500 credits is the $5 minimum. */
export const CUSTOM_USD_PER_CREDIT = 0.01;
export type CheckoutItem = PlanId | PackId | typeof CUSTOM_ITEM;

export function isCustom(value: unknown): value is typeof CUSTOM_ITEM {
  return value === CUSTOM_ITEM;
}
export function isValidCustomCredits(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= CUSTOM_MIN_CREDITS &&
    value <= CUSTOM_MAX_CREDITS
  );
}

export function isPlan(value: unknown): value is PlanId {
  return typeof value === "string" && (PLAN_IDS as readonly string[]).includes(value);
}
export function isPack(value: unknown): value is PackId {
  return typeof value === "string" && (PACK_IDS as readonly string[]).includes(value);
}
export function isInterval(value: unknown): value is Interval {
  return typeof value === "string" && (INTERVALS as readonly string[]).includes(value);
}

/**
 * Env var holding the Polar product id for an item, e.g. `POLAR_PRODUCT_PRO_ANNUAL` or
 * `POLAR_PRODUCT_PACK_2000`. Product ids are never accepted from the browser: the client only
 * names a catalog item, and the server maps it to the id.
 */
export function productEnvName(item: CheckoutItem, interval: Interval): string {
  if (isCustom(item)) return "POLAR_PRODUCT_CREDITS_CUSTOM";
  if (isPack(item)) return `POLAR_PRODUCT_${item.replace("-", "_").toUpperCase()}`;
  return `POLAR_PRODUCT_${item.toUpperCase()}_${interval.toUpperCase()}`;
}

export function resolveProductId(item: CheckoutItem, interval: Interval): string | null {
  const value = process.env[productEnvName(item, interval)]?.trim();
  return value && /^[0-9a-f-]{36}$/i.test(value) ? value : null;
}

/** Only Polar's hosted checkout is allowed as a redirect target. */
export function safeCheckoutUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    const ok = host === "polar.sh" || host.endsWith(".polar.sh");
    return url.protocol === "https:" && ok ? url.toString() : null;
  } catch {
    return null;
  }
}
