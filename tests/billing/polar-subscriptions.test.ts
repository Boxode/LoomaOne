import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  changeSubscription,
  getBillingSummary,
} from "@/features/billing/server/polar-subscriptions";

type Call = { url: string; method: string; auth: string | null; body: unknown };
let calls: Call[] = [];
let routes: Record<string, { status: number; body?: unknown }> = {};

function respond(status: number, body?: unknown) {
  return new Response(body === undefined ? null : JSON.stringify(body), { status });
}

beforeEach(() => {
  calls = [];
  routes = {};
  process.env.POLAR_ACCESS_TOKEN = "polar_oat_ORG_TOKEN";
  delete process.env.POLAR_SERVER;
  delete process.env.POLAR_CREDITS_METER_ID;
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit = {}) => {
      const headers = new Headers(init.headers);
      const method = init.method ?? "GET";
      calls.push({
        url,
        method,
        auth: headers.get("authorization"),
        body: init.body ? JSON.parse(init.body as string) : undefined,
      });
      const key = Object.keys(routes).find((k) => `${method} ${url}`.startsWith(k));
      const hit = key ? routes[key] : { status: 404 };
      return respond(hit.status, hit.body);
    })
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.POLAR_ACCESS_TOKEN;
  delete process.env.POLAR_CREDITS_METER_ID;
  delete process.env.POLAR_SERVER;
});

const RETURN = "https://getlooma.one/account#subscription";
const SESSION = {
  status: 201,
  body: { token: "polar_cst_CUSTOMER", customer_portal_url: "https://polar.sh/looma/portal" },
};
const activeSub = {
  id: "sub_9",
  status: "active",
  current_period_end: "2027-01-18T00:00:00Z",
  product: { name: "Studio Pro" },
};

describe("getBillingSummary", () => {
  it("reports not_configured without a Polar token", async () => {
    delete process.env.POLAR_ACCESS_TOKEN;
    expect(await getBillingSummary("user-1", RETURN)).toEqual({ status: "not_configured" });
    expect(calls).toHaveLength(0);
  });

  it("treats a missing Polar customer as 'no subscription yet'", async () => {
    routes["POST https://api.polar.sh/v1/customer-sessions/"] = { status: 404 };
    expect(await getBillingSummary("user-1", RETURN)).toEqual({
      status: "none",
      portalUrl: null,
      credits: null,
    });
  });

  it("returns the credit balance for someone with no subscription, and zero when never a customer", async () => {
    process.env.POLAR_CREDITS_METER_ID = "meter-ai";
    routes["POST https://api.polar.sh/v1/customer-sessions/"] = SESSION;
    routes["GET https://api.polar.sh/v1/customer-portal/subscriptions/"] = {
      status: 200,
      body: { items: [] },
    };
    routes["GET https://api.polar.sh/v1/customers/external/user-1/state"] = {
      status: 200,
      body: { active_meters: [{ meter_id: "meter-ai", balance: 750 }] },
    };
    expect(await getBillingSummary("user-1", RETURN)).toMatchObject({
      status: "none",
      credits: 750,
    });

    routes["POST https://api.polar.sh/v1/customer-sessions/"] = { status: 404 };
    routes["GET https://api.polar.sh/v1/customers/external/user-1/state"] = { status: 404 };
    expect(await getBillingSummary("user-1", RETURN)).toMatchObject({ status: "none", credits: 0 });
  });

  it("identifies the customer by the verified Supabase user id and reads with the customer token", async () => {
    process.env.POLAR_CREDITS_METER_ID = "meter-ai";
    routes["POST https://api.polar.sh/v1/customer-sessions/"] = SESSION;
    routes["GET https://api.polar.sh/v1/customer-portal/subscriptions/"] = {
      status: 200,
      body: { items: [activeSub] },
    };
    routes["GET https://api.polar.sh/v1/customers/external/user-1/state"] = {
      status: 200,
      body: {
        active_meters: [
          { meter_id: "meter-ai", balance: 4210.9 },
          { meter_id: "x", balance: 1 },
        ],
      },
    };

    const result = await getBillingSummary("user-1", RETURN);

    expect(result).toMatchObject({
      status: "ok",
      credits: 4210,
      portalUrl: "https://polar.sh/looma/portal",
      summary: { planName: "Studio Pro", canPause: true },
    });
    expect(calls[0].body).toEqual({ external_customer_id: "user-1", return_url: RETURN });
    expect(calls[0].auth).toBe("Bearer polar_oat_ORG_TOKEN");
    expect(calls[1].auth).toBe("Bearer polar_cst_CUSTOMER");
  });

  it("uses the sandbox host when POLAR_SERVER=sandbox", async () => {
    process.env.POLAR_SERVER = "sandbox";
    routes["POST https://sandbox-api.polar.sh/v1/customer-sessions/"] = { status: 404 };
    await getBillingSummary("user-1", RETURN);
    expect(calls[0].url).toContain("https://sandbox-api.polar.sh");
  });
});

describe("changeSubscription", () => {
  beforeEach(() => {
    routes["POST https://api.polar.sh/v1/customer-sessions/"] = SESSION;
  });

  it("pauses at the end of the period using the customer-scoped token", async () => {
    routes["GET https://api.polar.sh/v1/customer-portal/subscriptions/?"] = {
      status: 200,
      body: { items: [activeSub] },
    };
    routes["PATCH https://api.polar.sh/v1/customer-portal/subscriptions/sub_9"] = {
      status: 200,
      body: { ...activeSub, pause_at_period_end: true },
    };

    const result = await changeSubscription("user-1", "pause", RETURN);

    expect(result.ok).toBe(true);
    const patch = calls.find((c) => c.method === "PATCH");
    expect(patch?.body).toEqual({ pause_at_period_end: true });
    expect(patch?.auth).toBe("Bearer polar_cst_CUSTOMER");
  });

  it("resumes a paused subscription", async () => {
    routes["GET https://api.polar.sh/v1/customer-portal/subscriptions/?"] = {
      status: 200,
      body: { items: [{ ...activeSub, status: "paused" }] },
    };
    routes["PATCH https://api.polar.sh/v1/customer-portal/subscriptions/sub_9"] = {
      status: 200,
      body: activeSub,
    };
    await changeSubscription("user-1", "resume", RETURN);
    expect(calls.find((c) => c.method === "PATCH")?.body).toEqual({ resume: true });
  });

  it("cancels a scheduled pause instead of resuming when the sub is still active", async () => {
    routes["GET https://api.polar.sh/v1/customer-portal/subscriptions/?"] = {
      status: 200,
      body: { items: [{ ...activeSub, pause_at_period_end: true }] },
    };
    routes["PATCH https://api.polar.sh/v1/customer-portal/subscriptions/sub_9"] = {
      status: 200,
      body: activeSub,
    };
    await changeSubscription("user-1", "resume", RETURN);
    expect(calls.find((c) => c.method === "PATCH")?.body).toEqual({ pause_at_period_end: false });
  });

  it("does not call Polar when the action does not apply", async () => {
    routes["GET https://api.polar.sh/v1/customer-portal/subscriptions/?"] = {
      status: 200,
      body: { items: [activeSub] },
    };
    const result = await changeSubscription("user-1", "resume", RETURN);
    expect(result).toEqual({ ok: false, failure: "conflict" });
    expect(calls.some((c) => c.method === "PATCH")).toBe(false);
  });

  it("maps Polar errors to safe failure codes", async () => {
    routes["GET https://api.polar.sh/v1/customer-portal/subscriptions/?"] = {
      status: 200,
      body: { items: [activeSub] },
    };
    routes["PATCH https://api.polar.sh/v1/customer-portal/subscriptions/sub_9"] = { status: 403 };
    expect(await changeSubscription("user-1", "pause", RETURN)).toEqual({
      ok: false,
      failure: "not_allowed",
    });
    routes["PATCH https://api.polar.sh/v1/customer-portal/subscriptions/sub_9"] = { status: 402 };
    expect(await changeSubscription("user-1", "pause", RETURN)).toEqual({
      ok: false,
      failure: "payment_failed",
    });
  });

  it("returns no_subscription when the customer has none", async () => {
    routes["GET https://api.polar.sh/v1/customer-portal/subscriptions/?"] = {
      status: 200,
      body: { items: [] },
    };
    expect(await changeSubscription("user-1", "pause", RETURN)).toEqual({
      ok: false,
      failure: "no_subscription",
    });
  });
});
