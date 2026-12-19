# Billing with Polar.sh

Looma Studio plans and AI credits are sold through [Polar](https://polar.sh). This site only
**reads and pauses/resumes** a customer's subscription from `/account`; it never takes payments.

## The contract that ties everything together

> **A Polar customer's `external_id` is the Supabase user id (`auth.users.id`).**

Every place that creates or finds a customer must use that id:

| Where                                                                 | What to do                                                                                                         |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Checkout (the pricing page's buy buttons, not built in this repo yet) | Create the checkout session with `external_customer_id = <supabase user id>`. The user must be signed in first.    |
| Looma Docs / Studio backend (consumes credits)                        | Ingest usage events and read balances with the same `external_customer_id`.                                        |
| This site (`/account`)                                                | Mints a customer session with `external_customer_id` from the **verified** server session, never from the request. |

`external_id` cannot be changed once set, and the Supabase id never changes, so a customer cannot
be re-pointed at someone else's account. Deleting a Looma account does **not** cancel a Polar
subscription: the delete dialog warns people to cancel their plan first, and you should cancel it from Polar
(or add a webhook) if a deleted user still has an active plan.

## What `/account` does

- `/account` has a separate **AI credits** card (balance for anyone, subscribed or not, so pack and custom buyers see it) and a **Subscription** card. Both share one `GET /api/account/subscription` → plan name, status, renewal date, scheduled pause/cancel, and
  the AI-credit balance (when `POLAR_CREDITS_METER_ID` is set).
- `POST /api/account/subscription` `{action:"pause"|"resume"}` → `PATCH
/v1/customer-portal/subscriptions/{id}` with the customer token:
  - pause: `{"pause_at_period_end": true}` (billing stops after the paid period; access stays until then),
  - resume: `{"resume": true}` for a paused plan (**Polar charges immediately**) or
    `{"pause_at_period_end": false}` to cancel a scheduled pause.
- Invoices and payment method open in Polar's hosted customer portal.

## Checkout

- The browser only names a catalog item (`basico|pro|max` + `monthly|annual`, or `pack-500|2000|5000`).
  The server maps it to a Polar product id from env vars, so prices and products cannot be swapped client-side.
- Plans are blocked with `409 already_subscribed` when the customer has a live plan (Polar itself would
  allow a second one). Packs are one-time and always allowed.
- The email is prefilled only when Supabase has confirmed it. Polar locks the email of an existing customer.
- `success_url` is `/account?checkout_id=…`. That redirect is **not** proof of payment: access and credits
  must come from Polar (customer state / webhooks), never from this URL.
- Enterprise stays on the contact page.

## Setup checklist

1. In Polar → **Settings → Customer Portal**, enable **subscription pausing**. Without it the API
   answers 403 and the page shows "your plan can't be paused from here".
2. Create an **Organization Access Token** with scopes `customer_sessions:write`, `customers:read` and
   `checkouts:write`. Store it as a server secret: `wrangler secret put POLAR_ACCESS_TOKEN`.
3. Set `POLAR_SERVER=sandbox` while testing against `sandbox-api.polar.sh`; leave it unset (or
   `production`) for `api.polar.sh`. Sandbox and production use separate tokens and data.
4. Create one Polar product per plan/interval and per pack, and put their ids in the `POLAR_PRODUCT_*`
   env vars listed in `.env.example`. A missing id makes that button answer "Checkout isn't available yet".
5. For the credit balance, create a **Meter** and a **Meter Credits** benefit on your products, then set
   `POLAR_CREDITS_METER_ID` to that meter's id. Polar does not block usage at zero balance;
   enforcement belongs in the Looma backend.

## Not built here

- A Polar **webhook** receiver (needed only if this site must keep its own
  copy of subscription state, for example to revoke app access when a plan ends).
- Cancel, refund, plan change. Those stay in Polar's portal on purpose.
- API version: requests send `Polar-Version: 2026-10`. If Polar retires that version, update
  `API_VERSION` in `features/billing/server/polar-client.ts`.

## Custom-amount credits

`/pricing` lets people buy any number of credits: **500 minimum ($5), up to 100,000, $0.01 each**.

- Polar product `Custom credits (any amount)` is **unit-based** ($0.01 per unit, `minimum_units` 500).
  Polar's Meter Credits benefit does **not** scale with quantity, so the product has no benefit.
- Instead, Polar sends `order.paid` to `POST /api/webhooks/polar`. The route verifies the
  Standard Webhooks signature (`POLAR_WEBHOOK_SECRET`), and for that product grants `order.units`
  credits with `POST /v1/customer-meters/credits` (API `2027-01`). The order id is the
  `external_id`, so retries never double-grant. Failures answer 502 so Polar retries.
- Setup: register the endpoint in Polar → Webhooks (`https://<your-domain>/api/webhooks/polar`,
  event `order.paid`), then `wrangler secret put POLAR_WEBHOOK_SECRET`.
- This path is built from the docs and unit tests only; make one real sandbox/production purchase and
  confirm the balance on `/account` before relying on it.
