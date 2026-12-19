import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { verifyWebhook } from "@/features/billing/server/webhook-signature";
import { POST } from "@/app/api/webhooks/polar/route";

const RAW_SECRET = "super-secret-key-bytes-1234567890";
const SECRET = `whsec_${btoa(RAW_SECRET)}`;
const CUSTOM_PRODUCT = "59d169a3-c7f8-43ac-b347-d512bca81acd";

async function sign(secretBytes: string, id: string, ts: string, body: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secretBytes),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${id}.${ts}.${body}`)
  );
  return `v1,${btoa(String.fromCharCode(...new Uint8Array(sig)))}`;
}

const nowTs = () => String(Math.floor(Date.now() / 1000));

describe("verifyWebhook", () => {
  it("accepts a Standard Webhooks signature (whsec base64 key)", async () => {
    const ts = nowTs();
    const header = await sign(RAW_SECRET, "evt_1", ts, "{}");
    expect(
      await verifyWebhook({
        secret: SECRET,
        id: "evt_1",
        timestamp: ts,
        signatureHeader: header,
        rawBody: "{}",
      })
    ).toBe(true);
  });

  it("accepts the legacy key (full secret string as bytes) and multiple signatures", async () => {
    const ts = nowTs();
    const legacy = await sign(SECRET, "evt_1", ts, "{}");
    expect(
      await verifyWebhook({
        secret: SECRET,
        id: "evt_1",
        timestamp: ts,
        signatureHeader: `v1,AAAA ${legacy}`,
        rawBody: "{}",
      })
    ).toBe(true);
  });

  it("rejects tampered bodies, wrong secrets, stale timestamps and missing headers", async () => {
    const ts = nowTs();
    const header = await sign(RAW_SECRET, "evt_1", ts, "{}");
    const base = { secret: SECRET, id: "evt_1", timestamp: ts, signatureHeader: header };
    expect(await verifyWebhook({ ...base, rawBody: '{"x":1}' })).toBe(false);
    expect(await verifyWebhook({ ...base, secret: "whsec_" + btoa("other"), rawBody: "{}" })).toBe(
      false
    );
    const old = String(Number(ts) - 3600);
    const oldHeader = await sign(RAW_SECRET, "evt_1", old, "{}");
    expect(
      await verifyWebhook({ ...base, timestamp: old, signatureHeader: oldHeader, rawBody: "{}" })
    ).toBe(false);
    expect(await verifyWebhook({ ...base, id: null, rawBody: "{}" })).toBe(false);
    expect(await verifyWebhook({ ...base, signatureHeader: "garbage", rawBody: "{}" })).toBe(false);
  });
});

describe("POST /api/webhooks/polar", () => {
  let calls: Array<{ url: string; body: unknown; version: string | null }> = [];
  let polarStatus = 200;

  beforeEach(() => {
    calls = [];
    polarStatus = 200;
    process.env.POLAR_WEBHOOK_SECRET = SECRET;
    process.env.POLAR_ACCESS_TOKEN = "polar_oat_x";
    process.env.POLAR_CREDITS_METER_ID = "meter-1";
    process.env.POLAR_PRODUCT_CREDITS_CUSTOM = CUSTOM_PRODUCT;
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init: RequestInit = {}) => {
        calls.push({
          url,
          body: init.body ? JSON.parse(init.body as string) : undefined,
          version: new Headers(init.headers).get("polar-version"),
        });
        return new Response("{}", { status: polarStatus });
      })
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    for (const k of Object.keys(process.env)) if (k.startsWith("POLAR_")) delete process.env[k];
  });

  async function send(payload: unknown, opts: { badSig?: boolean } = {}) {
    const body = JSON.stringify(payload);
    const ts = nowTs();
    const sig = opts.badSig ? "v1,AAAA" : await sign(RAW_SECRET, "evt_9", ts, body);
    return POST(
      new Request("https://getlooma.one/api/webhooks/polar", {
        method: "POST",
        headers: { "webhook-id": "evt_9", "webhook-timestamp": ts, "webhook-signature": sig },
        body,
      })
    );
  }

  const order = (over: Record<string, unknown> = {}) => ({
    type: "order.paid",
    data: { id: "ord_1", product_id: CUSTOM_PRODUCT, units: 1200, customer_id: "cus_1", ...over },
  });

  it("rejects unsigned or badly signed requests without calling Polar", async () => {
    expect((await send(order(), { badSig: true })).status).toBe(403);
    expect(calls).toHaveLength(0);
  });

  it("grants exactly the purchased credits, idempotent per order", async () => {
    const res = await send(order());
    expect(res.status).toBe(200);
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe("https://api.polar.sh/v1/customer-meters/credits");
    expect(calls[0].version).toBe("2027-01");
    expect(calls[0].body).toEqual({
      customer_id: "cus_1",
      meter_id: "meter-1",
      units: 1200,
      rollover: true,
      external_id: "order:ord_1",
    });
  });

  it("ignores orders for other products", async () => {
    expect((await send(order({ product_id: "other" }))).status).toBe(200);
    expect(calls).toHaveLength(0);
  });

  it("never grants an out-of-range amount", async () => {
    expect((await send(order({ units: 5_000_000 }))).status).toBe(202);
    expect((await send(order({ units: 10 }))).status).toBe(202);
    expect(calls).toHaveLength(0);
  });

  it("asks Polar to retry when granting fails", async () => {
    polarStatus = 500;
    expect((await send(order())).status).toBe(502);
  });

  it("is unavailable without a webhook secret", async () => {
    delete process.env.POLAR_WEBHOOK_SECRET;
    expect((await send(order())).status).toBe(503);
  });
});
