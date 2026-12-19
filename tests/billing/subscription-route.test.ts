import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const getUser = vi.fn();
const getAal = vi.fn();
const changeSubscription = vi.fn();
const getBillingSummary = vi.fn();

vi.mock("@/features/auth/lib/supabase-server", () => ({
  createSupabaseServerClient: vi.fn(async () => ({
    auth: { getUser, mfa: { getAuthenticatorAssuranceLevel: getAal } },
  })),
}));
vi.mock("@/features/billing/server/polar-subscriptions", () => ({
  changeSubscription: (...args: unknown[]) => changeSubscription(...args),
  getBillingSummary: (...args: unknown[]) => getBillingSummary(...args),
}));

import { GET, POST } from "@/app/api/account/subscription/route";

const NOW = Date.parse("2026-12-18T12:00:00Z");

function post(body: unknown, origin = "https://getlooma.one") {
  return new Request("https://getlooma.one/api/account/subscription", {
    method: "POST",
    headers: { "content-type": "application/json", origin },
    body: JSON.stringify(body),
  });
}

describe("/api/account/subscription", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    getUser.mockResolvedValue({
      data: {
        user: { id: `u-${Math.random()}`, last_sign_in_at: new Date(NOW - 60_000).toISOString() },
      },
      error: null,
    });
    getAal.mockResolvedValue({
      data: { nextLevel: "aal1", currentLevel: "aal1", currentAuthenticationMethods: [] },
    });
    changeSubscription.mockResolvedValue({ ok: true, response: { status: "ok" } });
    getBillingSummary.mockResolvedValue({ status: "none", portalUrl: null });
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("GET requires a signed-in user and passes the verified id to Polar", async () => {
    getUser.mockResolvedValueOnce({ data: { user: null }, error: { message: "x" } });
    expect((await GET(new Request("https://getlooma.one/api/account/subscription"))).status).toBe(
      401
    );

    const res = await GET(new Request("https://getlooma.one/api/account/subscription"));
    expect(res.status).toBe(200);
    expect(getBillingSummary).toHaveBeenCalledWith(
      expect.stringMatching(/^u-/),
      "https://getlooma.one/account#subscription"
    );
  });

  it("POST rejects cross-origin requests", async () => {
    const res = await POST(post({ action: "pause" }, "https://evil.example"));
    expect(res.status).toBe(403);
    expect(changeSubscription).not.toHaveBeenCalled();
  });

  it("POST refuses to pause without the typed phrase", async () => {
    const res = await POST(post({ action: "pause", confirmation: "ok" }));
    expect(res.status).toBe(400);
    expect(changeSubscription).not.toHaveBeenCalled();
  });

  it("POST pauses with the phrase in either language, accents optional", async () => {
    expect(
      (await POST(post({ action: "pause", confirmation: "Pause my subscription" }))).status
    ).toBe(200);
    expect(
      (await POST(post({ action: "pause", confirmation: "pausar mi suscripcion" }))).status
    ).toBe(200);
    expect(changeSubscription).toHaveBeenCalledTimes(2);
  });

  it("POST ignores any subscription or customer id sent by the client", async () => {
    await POST(
      post({
        action: "pause",
        confirmation: "pause my subscription",
        subscriptionId: "sub_x",
        userId: "other",
      })
    );
    const [userId, action] = changeSubscription.mock.calls[0];
    expect(userId).toMatch(/^u-/);
    expect(action).toBe("pause");
  });

  it("POST rejects unknown actions (no cancel or refund through this route)", async () => {
    expect((await POST(post({ action: "cancel" }))).status).toBe(400);
    expect((await POST(post({ action: "revoke" }))).status).toBe(400);
  });

  it("POST requires a recent sign-in", async () => {
    getUser.mockResolvedValue({
      data: { user: { id: "u-stale", last_sign_in_at: new Date(NOW - 3_600_000).toISOString() } },
      error: null,
    });
    const res = await POST(post({ action: "resume" }));
    expect(res.status).toBe(403);
    expect(((await res.json()) as { code: string }).code).toBe("recent_login_required");
  });

  it("POST maps Polar failures to HTTP statuses", async () => {
    changeSubscription.mockResolvedValue({ ok: false, failure: "not_allowed" });
    expect((await POST(post({ action: "resume" }))).status).toBe(403);
    changeSubscription.mockResolvedValue({ ok: false, failure: "payment_failed" });
    expect((await POST(post({ action: "resume" }))).status).toBe(402);
  });
});
