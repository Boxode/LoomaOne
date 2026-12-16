import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET } from "@/app/auth/callback/route";

describe("GET /auth/callback (Supabase OAuth PKCE)", () => {
  it("redirects to /login?error=missing_code when authorization code is absent", async () => {
    const req = new NextRequest("https://getlooma.one/auth/callback");
    const res = await GET(req);
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("https://getlooma.one/login?error=missing_code");
  });

  it("redirects to /login?error=auth_not_configured when Supabase env vars are missing", async () => {
    const req = new NextRequest(
      "https://getlooma.one/auth/callback?code=test-pkce-code&next=//evil.com"
    );
    const res = await GET(req);
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe(
      "https://getlooma.one/login?error=auth_not_configured"
    );
  });
});
