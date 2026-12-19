/** Subset of Polar's `CustomerSubscription` that the account page needs. */
export interface PolarSubscription {
  id: string;
  status: string;
  current_period_end?: string | null;
  cancel_at_period_end?: boolean;
  pause_at_period_end?: boolean;
  resumes_at?: string | null;
  product?: { name?: string } | null;
}

export type SubscriptionState = "active" | "trialing" | "past_due" | "paused";

export interface SubscriptionSummary {
  /** Never sent to Polar: the id is looked up server-side from the signed-in customer. */
  planName: string;
  state: SubscriptionState;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  /** A pause is scheduled for the end of the current period. */
  pauseScheduled: boolean;
  resumesAt: string | null;
  canPause: boolean;
  canResume: boolean;
}

const RELEVANT: ReadonlyArray<string> = ["active", "trialing", "past_due", "paused"];

/** Picks the subscription worth showing: a live one first, a paused one next. */
export function pickRelevantSubscription(items: PolarSubscription[]): PolarSubscription | null {
  const live = items.find((item) => RELEVANT.includes(item.status) && item.status !== "paused");
  return live ?? items.find((item) => item.status === "paused") ?? null;
}

export function summarizeSubscription(raw: PolarSubscription): SubscriptionSummary | null {
  if (!RELEVANT.includes(raw.status)) return null;
  const state = raw.status as SubscriptionState;
  const cancelAtPeriodEnd = Boolean(raw.cancel_at_period_end);
  const pauseScheduled = Boolean(raw.pause_at_period_end);

  return {
    planName: raw.product?.name?.slice(0, 80) || "Looma Studio",
    state,
    currentPeriodEnd: raw.current_period_end ?? null,
    cancelAtPeriodEnd,
    pauseScheduled,
    resumesAt: raw.resumes_at ?? null,
    canPause: state === "active" && !cancelAtPeriodEnd && !pauseScheduled,
    canResume: state === "paused" || pauseScheduled,
  };
}

/** Polar's hosted portal only; anything else is dropped before reaching the browser. */
export function safePortalUrl(value: unknown): string | null {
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

export type BillingResponse =
  | { status: "not_configured" }
  | { status: "none"; portalUrl: string | null; credits: number | null }
  | {
      status: "ok";
      summary: SubscriptionSummary;
      credits: number | null;
      portalUrl: string | null;
    };
