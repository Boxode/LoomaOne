import {
  isCustom,
  isPack,
  resolveProductId,
  safeCheckoutUrl,
  type CheckoutItem,
  type Interval,
} from "../lib/checkout-catalog";
import { getPolarConfig, polarFetch } from "./polar-client";
import { hasLiveSubscription } from "./polar-subscriptions";

export type CheckoutFailure =
  "not_configured" | "unknown_product" | "already_subscribed" | "unavailable";

interface CheckoutSession {
  url?: string;
}

/**
 * Creates a Polar checkout for the signed-in user. The customer is tied to the Supabase user id
 * (`external_customer_id`), so credits land on the same account /account reads from.
 */
export async function createCheckout(input: {
  userId: string;
  email: string | null;
  item: CheckoutItem;
  /** Credits to buy; only for the custom-amount item. */
  credits?: number;
  interval: Interval;
  origin: string;
}): Promise<{ ok: true; url: string } | { ok: false; failure: CheckoutFailure }> {
  const config = getPolarConfig();
  if (!config) return { ok: false, failure: "not_configured" };

  const productId = resolveProductId(input.item, input.interval);
  if (!productId) return { ok: false, failure: "unknown_product" };

  // Polar does not stop a second subscription to the same plan, so plans are guarded here.
  if (
    !isPack(input.item) &&
    !isCustom(input.item) &&
    (await hasLiveSubscription(config, input.userId, input.origin))
  ) {
    return { ok: false, failure: "already_subscribed" };
  }

  const { status, data } = await polarFetch<CheckoutSession>(config, "/v1/checkouts/", {
    method: "POST",
    body: {
      products: [productId],
      ...(isCustom(input.item) ? { units: input.credits } : {}),
      external_customer_id: input.userId,
      ...(input.email ? { customer_email: input.email } : {}),
      success_url: `${input.origin}/account?checkout_id={CHECKOUT_ID}#subscription`,
      return_url: `${input.origin}/pricing`,
      allow_discount_codes: true,
    },
  });

  const url = status === 201 ? safeCheckoutUrl(data?.url) : null;
  return url ? { ok: true, url } : { ok: false, failure: "unavailable" };
}
