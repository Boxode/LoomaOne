import {
  CUSTOM_MAX_CREDITS,
  CUSTOM_MIN_CREDITS,
  isValidCustomCredits,
} from "../lib/checkout-catalog";
import { getPolarConfig, polarFetch } from "./polar-client";

interface PaidOrder {
  id?: unknown;
  product_id?: unknown;
  units?: unknown;
  customer_id?: unknown;
  status?: unknown;
  paid?: unknown;
}

export type GrantResult =
  | { handled: false }
  | { handled: true; granted: number }
  | { handled: true; error: "not_configured" | "invalid_order" | "polar_failed" };

/**
 * `order.paid` for the custom-credits product: unit-based purchases do not scale a Meter Credits
 * benefit, so the exact number of credits bought (`units`) is granted here. The Polar order id is
 * the idempotency key, so webhook retries cannot grant twice.
 */
export async function grantCustomCredits(order: PaidOrder): Promise<GrantResult> {
  const productId = process.env.POLAR_PRODUCT_CREDITS_CUSTOM?.trim();
  if (!productId || order.product_id !== productId) return { handled: false };

  const config = getPolarConfig();
  if (!config?.creditsMeterId) return { handled: true, error: "not_configured" };

  const { id, units, customer_id: customerId } = order;
  if (
    typeof id !== "string" ||
    typeof customerId !== "string" ||
    !isValidCustomCredits(units) ||
    units < CUSTOM_MIN_CREDITS ||
    units > CUSTOM_MAX_CREDITS
  ) {
    return { handled: true, error: "invalid_order" };
  }

  const { status } = await polarFetch(config, "/v1/customer-meters/credits", {
    method: "POST",
    version: "2027-01",
    body: {
      customer_id: customerId,
      meter_id: config.creditsMeterId,
      units,
      rollover: true,
      external_id: `order:${id}`,
    },
  });
  // 2xx: granted. A repeat with the same external_id is also answered as success.
  return status >= 200 && status < 300
    ? { handled: true, granted: units }
    : { handled: true, error: "polar_failed" };
}
