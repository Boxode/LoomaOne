import { describe, expect, it } from "vitest";
import {
  getTrustedClientIp,
  isSameOriginRequest,
  readJsonBody,
  sanitizeInternalPath,
} from "@/shared/lib/security";

describe("sanitizeInternalPath (open-redirect guard)", () => {
  it.each([
    "//evil.com",
    "/\\evil.com",
    "/\\/evil.com",
    "https://evil.com",
    "javascript:alert(1)",
    "/ok\r\nLocation: https://evil.com",
    "evil.com",
  ])("rejects %j", (candidate) => {
    expect(sanitizeInternalPath(candidate, "/pricing")).toBe("/pricing");
  });

  it("keeps safe same-origin paths", () => {
    expect(sanitizeInternalPath("/reset-password", "/pricing")).toBe("/reset-password");
    expect(sanitizeInternalPath("/apps/docs?x=1#top", "/pricing")).toBe("/apps/docs?x=1#top");
    expect(sanitizeInternalPath(null, "/pricing")).toBe("/pricing");
  });
});

describe("isSameOriginRequest (CSRF guard)", () => {
  const make = (origin?: string) =>
    new Request("https://getlooma.one/auth/signout", {
      method: "POST",
      headers: origin ? { origin } : {},
    });

  it("accepts same-origin and origin-less requests", () => {
    expect(isSameOriginRequest(make("https://getlooma.one"))).toBe(true);
    expect(isSameOriginRequest(make())).toBe(true);
  });

  it("rejects cross-origin or malformed origins", () => {
    expect(isSameOriginRequest(make("https://evil.com"))).toBe(false);
    expect(isSameOriginRequest(make("null"))).toBe(false);
  });
});

describe("getTrustedClientIp", () => {
  it("prefers the edge-provided header over spoofable X-Forwarded-For", () => {
    const headers = new Headers({ "cf-connecting-ip": "1.2.3.4", "x-forwarded-for": "9.9.9.9" });
    expect(getTrustedClientIp(headers)).toBe("1.2.3.4");
  });

  it("uses the right-most forwarded hop when no edge header exists", () => {
    const headers = new Headers({ "x-forwarded-for": "6.6.6.6, 5.5.5.5" });
    expect(getTrustedClientIp(headers)).toBe("5.5.5.5");
  });
});

describe("readJsonBody", () => {
  it("rejects oversized and invalid bodies", async () => {
    const big = new Request("http://x/", {
      method: "POST",
      body: JSON.stringify({ a: "x".repeat(5000) }),
    });
    expect(await readJsonBody(big, 1024)).toBeNull();
    const bad = new Request("http://x/", { method: "POST", body: "{nope" });
    expect(await readJsonBody(bad, 1024)).toBeNull();
    const ok = new Request("http://x/", { method: "POST", body: '{"a":1}' });
    expect(await readJsonBody(ok, 1024)).toEqual({ a: 1 });
  });
});
