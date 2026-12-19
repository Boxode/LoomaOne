import {
  pickRelevantSubscription,
  safePortalUrl,
  summarizeSubscription,
  type BillingResponse,
  type PolarSubscription,
} from "../lib/subscription-summary";
import { getPolarConfig, polarFetch, type PolarConfig } from "./polar-client";

export type BillingAction = "pause" | "resume";

export type BillingFailure =
  | "not_configured"
  | "no_subscription"
  | "not_allowed"
  | "payment_failed"
  | "conflict"
  | "unavailable";

interface CustomerSession {
  token: string;
  customer_portal_url?: string;
}

interface SubscriptionList {
  items?: PolarSubscription[];
}

interface CustomerState {
  active_meters?: Array<{ meter_id: string; balance: number }>;
}

/**
 * Looma identifies a customer in Polar by their Supabase user id (`external_customer_id`). The
 * id comes from the verified server session, never from the request, and every subscription call
 * uses a customer-scoped token, so a user can only ever reach their own subscription.
 */
async function openCustomerSession(
  config: PolarConfig,
  userId: string,
  returnUrl: string
): Promise<CustomerSession | null> {
  const { status, data } = await polarFetch<CustomerSession>(config, "/v1/customer-sessions/", {
    method: "POST",
    body: { external_customer_id: userId, return_url: returnUrl },
  });
  return status === 201 && data?.token ? data : null;
}

async function loadSubscription(config: PolarConfig, session: CustomerSession) {
  const { status, data } = await polarFetch<SubscriptionList>(
    config,
    "/v1/customer-portal/subscriptions/?limit=20",
    { bearer: session.token }
  );
  if (status !== 200) return { ok: false as const };
  return { ok: true as const, subscription: pickRelevantSubscription(data?.items ?? []) };
}

async function loadCredits(config: PolarConfig, userId: string): Promise<number | null> {
  if (!config.creditsMeterId) return null;
  const { status, data } = await polarFetch<CustomerState>(
    config,
    `/v1/customers/external/${encodeURIComponent(userId)}/state`
  );
  // No Polar customer yet means nothing has been bought, so the balance is zero.
  if (status === 404) return 0;
  if (status !== 200) return null;
  const meter = data?.active_meters?.find((m) => m.meter_id === config.creditsMeterId);
  return typeof meter?.balance === "number" ? Math.max(0, Math.floor(meter.balance)) : 0;
}

export async function getBillingSummary(
  userId: string,
  returnUrl: string
): Promise<BillingResponse | { status: "error" }> {
  const config = getPolarConfig();
  if (!config) return { status: "not_configured" };

  const session = await openCustomerSession(config, userId, returnUrl);
  // No Polar customer yet means the person has never checked out.
  if (!session)
    return { status: "none", portalUrl: null, credits: await loadCredits(config, userId) };

  const portalUrl = safePortalUrl(session.customer_portal_url);
  const loaded = await loadSubscription(config, session);
  if (!loaded.ok) return { status: "error" };

  const summary = loaded.subscription ? summarizeSubscription(loaded.subscription) : null;
  if (!summary) return { status: "none", portalUrl, credits: await loadCredits(config, userId) };

  return { status: "ok", summary, credits: await loadCredits(config, userId), portalUrl };
}

/** Pauses (at the end of the paid period) or resumes the customer's subscription. */
export async function changeSubscription(
  userId: string,
  action: BillingAction,
  returnUrl: string
): Promise<{ ok: true; response: BillingResponse } | { ok: false; failure: BillingFailure }> {
  const config = getPolarConfig();
  if (!config) return { ok: false, failure: "not_configured" };

  const session = await openCustomerSession(config, userId, returnUrl);
  if (!session) return { ok: false, failure: "no_subscription" };

  const loaded = await loadSubscription(config, session);
  if (!loaded.ok) return { ok: false, failure: "unavailable" };
  const current = loaded.subscription ? summarizeSubscription(loaded.subscription) : null;
  if (!loaded.subscription || !current) return { ok: false, failure: "no_subscription" };

  let body: Record<string, unknown>;
  if (action === "pause") {
    if (!current.canPause) return { ok: false, failure: "conflict" };
    body = { pause_at_period_end: true };
  } else {
    if (!current.canResume) return { ok: false, failure: "conflict" };
    body = current.state === "paused" ? { resume: true } : { pause_at_period_end: false };
  }

  const { status, data } = await polarFetch<PolarSubscription>(
    config,
    `/v1/customer-portal/subscriptions/${encodeURIComponent(loaded.subscription.id)}`,
    { method: "PATCH", bearer: session.token, body }
  );
  if (status === 402) return { ok: false, failure: "payment_failed" };
  if (status === 403) return { ok: false, failure: "not_allowed" };
  if (status === 409) return { ok: false, failure: "conflict" };
  if (status !== 200 || !data) return { ok: false, failure: "unavailable" };

  const summary = summarizeSubscription(data);
  if (!summary) return { ok: false, failure: "unavailable" };
  return {
    ok: true,
    response: {
      status: "ok",
      summary,
      credits: await loadCredits(config, userId),
      portalUrl: safePortalUrl(session.customer_portal_url),
    },
  };
}

/** True when the customer already has a live (active, trialing, past due or paused) plan. */
export async function hasLiveSubscription(
  config: PolarConfig,
  userId: string,
  origin: string
): Promise<boolean> {
  const session = await openCustomerSession(config, userId, `${origin}/account`);
  if (!session) return false;
  const loaded = await loadSubscription(config, session);
  return loaded.ok && loaded.subscription !== null;
}
