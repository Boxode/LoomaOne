import { describe, expect, it } from "vitest";
import {
  pickRelevantSubscription,
  safePortalUrl,
  summarizeSubscription,
  type PolarSubscription,
} from "@/features/billing/lib/subscription-summary";

const sub = (overrides: Partial<PolarSubscription>): PolarSubscription => ({
  id: "sub_1",
  status: "active",
  current_period_end: "2027-01-18T00:00:00Z",
  product: { name: "Studio Pro" },
  ...overrides,
});

describe("summarizeSubscription", () => {
  it("lets an active subscription be paused but not resumed", () => {
    const summary = summarizeSubscription(sub({}));
    expect(summary).toMatchObject({ state: "active", canPause: true, canResume: false });
    expect(summary?.planName).toBe("Studio Pro");
  });

  it("offers resume for a paused subscription and for a scheduled pause", () => {
    expect(summarizeSubscription(sub({ status: "paused" }))).toMatchObject({
      canPause: false,
      canResume: true,
    });
    expect(summarizeSubscription(sub({ pause_at_period_end: true }))).toMatchObject({
      pauseScheduled: true,
      canPause: false,
      canResume: true,
    });
  });

  it("does not offer pausing while a cancellation is scheduled", () => {
    expect(summarizeSubscription(sub({ cancel_at_period_end: true }))).toMatchObject({
      cancelAtPeriodEnd: true,
      canPause: false,
    });
  });

  it("ignores ended subscriptions and falls back to a default plan name", () => {
    expect(summarizeSubscription(sub({ status: "canceled" }))).toBeNull();
    expect(summarizeSubscription(sub({ product: null }))?.planName).toBe("Looma Studio");
  });
});

describe("pickRelevantSubscription", () => {
  it("prefers a live subscription over a paused one and ignores ended ones", () => {
    const picked = pickRelevantSubscription([
      sub({ id: "old", status: "canceled" }),
      sub({ id: "paused", status: "paused" }),
      sub({ id: "live", status: "active" }),
    ]);
    expect(picked?.id).toBe("live");
    expect(pickRelevantSubscription([sub({ status: "canceled" })])).toBeNull();
    expect(pickRelevantSubscription([])).toBeNull();
  });
});

describe("safePortalUrl", () => {
  it("only passes through https URLs on polar.sh", () => {
    expect(safePortalUrl("https://polar.sh/acme/portal?customer_session_token=x")).not.toBeNull();
    expect(safePortalUrl("https://sandbox.polar.sh/acme/portal")).not.toBeNull();
    expect(safePortalUrl("http://polar.sh/portal")).toBeNull();
    expect(safePortalUrl("https://polar.sh.evil.example/portal")).toBeNull();
    expect(safePortalUrl("javascript:alert(1)")).toBeNull();
    expect(safePortalUrl(undefined)).toBeNull();
  });
});
