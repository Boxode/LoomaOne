import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  productEnvName,
  resolveProductId,
  safeCheckoutUrl,
} from "@/features/billing/lib/checkout-catalog";

const getUser = vi.fn();
vi.mock("@/features/auth/lib/supabase-server", () => ({
  createSupabaseServerClient: vi.fn(async () => ({ auth: { getUser } })),
}));

import { POST } from "@/app/api/billing/checkout/route";

const PRO_ANNUAL = "11111111-1111-4111-8111-111111111111";
const PACK = "22222222-2222-4222-8222-222222222222";

let calls: Array<{ url: string; method: string; body: unknown }> = [];
let subscriptions: unknown[] = [];

function post(body: unknown, origin = "https://getlooma.one") {
  return new Request("https://getlooma.one/api/billing/checkout", {
    method: "POST",
    headers: { "content-type": "application/json", origin },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  calls = [];
  subscriptions = [];
  process.env.POLAR_ACCESS_TOKEN = "polar_oat_x";
  process.env.POLAR_PRODUCT_PRO_ANNUAL = PRO_ANNUAL;
  process.env.POLAR_PRODUCT_PACK_2000 = PACK;
  getUser.mockResolvedValue({
    data: {
      user: { id: `u-${Math.random()}`, email: "a@b.co", email_confirmed_at: "2026-01-01" },
    },
    error: null,
  });
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit = {}) => {
      const method = init.method ?? "GET";
      calls.push({ url, method, body: init.body ? JSON.parse(init.body as string) : undefined });
      if (url.endsWith("/v1/customer-sessions/")) {
        return new Response(JSON.stringify({ token: "polar_cst_x" }), { status: 201 });
      }
      if (url.includes("/v1/customer-portal/subscriptions/")) {
        return new Response(JSON.stringify({ items: subscriptions }), { status: 200 });
      }
      if (url.endsWith("/v1/checkouts/")) {
        return new Response(JSON.stringify({ url: "https://buy.polar.sh/c/abc" }), { status: 201 });
      }
      return new Response(null, { status: 404 });
    })
  );
});
afterEach(() => {
  vi.unstubAllGlobals();
  for (const k of Object.keys(process.env)) if (k.startsWith("POLAR_")) delete process.env[k];
});

describe("checkout catalog", () => {
  it("maps catalog items to env var names", () => {
    expect(productEnvName("pro", "annual")).toBe("POLAR_PRODUCT_PRO_ANNUAL");
    expect(productEnvName("pack-2000", "monthly")).toBe("POLAR_PRODUCT_PACK_2000");
  });
  it("ignores malformed product ids", () => {
    process.env.POLAR_PRODUCT_MAX_MONTHLY = "not-a-uuid";
    expect(resolveProductId("max", "monthly")).toBeNull();
  });
  it("only redirects to polar.sh over https", () => {
    expect(safeCheckoutUrl("https://buy.polar.sh/c/x")).not.toBeNull();
    expect(safeCheckoutUrl("https://polar.sh.evil.example/c")).toBeNull();
    expect(safeCheckoutUrl("http://polar.sh/c")).toBeNull();
    expect(safeCheckoutUrl("javascript:alert(1)")).toBeNull();
  });
});

describe("POST /api/billing/checkout", () => {
  it("creates a checkout tied to the verified user, with the server-side product id", async () => {
    const res = await POST(post({ item: "pro", interval: "annual" }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ url: "https://buy.polar.sh/c/abc" });
    const create = calls.find((c) => c.url.endsWith("/v1/checkouts/"));
    expect(create?.body).toMatchObject({
      products: [PRO_ANNUAL],
      customer_email: "a@b.co",
      success_url: "https://getlooma.one/account?checkout_id={CHECKOUT_ID}#subscription",
    });
    expect((create?.body as { external_customer_id: string }).external_customer_id).toMatch(/^u-/);
  });

  it("does not prefill an unconfirmed email", async () => {
    getUser.mockResolvedValue({
      data: { user: { id: "u-x", email: "a@b.co", email_confirmed_at: null } },
      error: null,
    });
    await POST(post({ item: "pro", interval: "annual" }));
    expect(calls.find((c) => c.url.endsWith("/v1/checkouts/"))?.body).not.toHaveProperty(
      "customer_email"
    );
  });

  it("refuses a second plan when a subscription is live, but lets packs through", async () => {
    subscriptions = [{ id: "sub_1", status: "active" }];
    const plan = await POST(post({ item: "pro", interval: "annual" }));
    expect(plan.status).toBe(409);
    expect(calls.some((c) => c.url.endsWith("/v1/checkouts/"))).toBe(false);

    const pack = await POST(post({ item: "pack-2000" }));
    expect(pack.status).toBe(200);
  });

  it("rejects unknown items, client-sent product ids and cross-origin calls", async () => {
    expect((await POST(post({ item: "enterprise" }))).status).toBe(400);
    expect((await POST(post({ item: "pro", interval: "weekly" }))).status).toBe(400);
    expect((await POST(post({ item: "pro" }, "https://evil.example"))).status).toBe(403);
    await POST(post({ item: "pack-2000", products: ["33333333-3333-4333-8333-333333333333"] }));
    expect(calls.find((c) => c.url.endsWith("/v1/checkouts/"))?.body).toMatchObject({
      products: [PACK],
    });
  });

  it("requires sign-in and reports missing product configuration", async () => {
    getUser.mockResolvedValueOnce({ data: { user: null }, error: { message: "x" } });
    expect((await POST(post({ item: "pro", interval: "annual" }))).status).toBe(401);
    delete process.env.POLAR_PRODUCT_PRO_ANNUAL;
    expect((await POST(post({ item: "pro", interval: "annual" }))).status).toBe(503);
  });
});

describe("custom credits checkout", () => {
  beforeEach(() => {
    process.env.POLAR_PRODUCT_CREDITS_CUSTOM = "44444444-4444-4444-8444-444444444444";
  });

  it("passes the chosen credits as units and skips the subscription guard", async () => {
    subscriptions = [{ id: "sub_1", status: "active" }];
    const res = await POST(post({ item: "credits-custom", credits: 1250 }));
    expect(res.status).toBe(200);
    expect(calls.find((c) => c.url.endsWith("/v1/checkouts/"))?.body).toMatchObject({
      products: ["44444444-4444-4444-8444-444444444444"],
      units: 1250,
    });
  });

  it("rejects amounts below 500, above the cap, or non-integer", async () => {
    for (const credits of [499, 100_001, 600.5, "600", null, undefined]) {
      expect((await POST(post({ item: "credits-custom", credits }))).status).toBe(400);
    }
    expect(calls.some((c) => c.url.endsWith("/v1/checkouts/"))).toBe(false);
  });
});
