import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const getUser = vi.fn();
const getAal = vi.fn();
const updateUser = vi.fn();
const signOut = vi.fn();
const deleteUser = vi.fn();
const storageRemove = vi.fn();

vi.mock("@/features/auth/lib/supabase-server", () => ({
  createSupabaseServerClient: vi.fn(async () => ({
    auth: { getUser, updateUser, signOut, mfa: { getAuthenticatorAssuranceLevel: getAal } },
  })),
}));

let adminConfigured = true;
vi.mock("@/features/account/server/admin-client", () => ({
  createSupabaseAdminClient: () =>
    adminConfigured
      ? {
          auth: { admin: { deleteUser } },
          storage: { from: () => ({ remove: storageRemove }) },
        }
      : null,
}));

import { POST as deleteAccount } from "@/app/api/account/delete/route";
import { POST as changePassword } from "@/app/api/account/password/route";
import { POST as changeEmail } from "@/app/api/account/email/route";

const NOW = Date.parse("2026-12-18T12:00:00Z");

function user(overrides: Record<string, unknown> = {}) {
  return {
    id: `user-${Math.random()}`,
    email: "me@example.com",
    last_sign_in_at: new Date(NOW - 60_000).toISOString(),
    identities: [{ provider: "email" }],
    ...overrides,
  };
}

function request(
  path: string,
  body: unknown,
  init: { origin?: string; contentType?: string } = {}
) {
  return new Request(`https://getlooma.one${path}`, {
    method: "POST",
    headers: {
      "content-type": init.contentType ?? "application/json",
      "origin": init.origin ?? "https://getlooma.one",
    },
    body: JSON.stringify(body),
  });
}

async function codeOf(response: Response) {
  return ((await response.json()) as { code?: string }).code;
}

describe("sensitive account routes", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    adminConfigured = true;
    getUser.mockResolvedValue({ data: { user: user() }, error: null });
    getAal.mockResolvedValue({
      data: { nextLevel: "aal1", currentLevel: "aal1", currentAuthenticationMethods: [] },
    });
    updateUser.mockResolvedValue({ error: null });
    signOut.mockResolvedValue({ error: null });
    deleteUser.mockResolvedValue({ error: null });
    storageRemove.mockResolvedValue({ error: null });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("rejects cross-origin requests (CSRF) before touching Supabase", async () => {
    const res = await deleteAccount(
      request(
        "/api/account/delete",
        { confirmation: "delete my account" },
        { origin: "https://evil.example" }
      )
    );
    expect(res.status).toBe(403);
    expect(getUser).not.toHaveBeenCalled();
  });

  it("requires a JSON content type and a sane body", async () => {
    const wrongType = await deleteAccount(
      request("/api/account/delete", {}, { contentType: "text/plain" })
    );
    expect(wrongType.status).toBe(415);

    const huge = await deleteAccount(request("/api/account/delete", { x: "a".repeat(5000) }));
    expect(huge.status).toBe(400);
  });

  it("returns 401 when nobody is signed in", async () => {
    getUser.mockResolvedValue({ data: { user: null }, error: { message: "no session" } });
    const res = await deleteAccount(
      request("/api/account/delete", { confirmation: "delete my account" })
    );
    expect(res.status).toBe(401);
  });

  it("asks to sign in again when the session is stale", async () => {
    getUser.mockResolvedValue({
      data: { user: user({ last_sign_in_at: new Date(NOW - 3_600_000).toISOString() }) },
      error: null,
    });
    const res = await deleteAccount(
      request("/api/account/delete", { confirmation: "delete my account" })
    );
    expect(res.status).toBe(403);
    expect(await codeOf(res)).toBe("recent_login_required");
    expect(deleteUser).not.toHaveBeenCalled();
  });

  it("asks for a fresh authenticator code when 2FA is enrolled but not just verified", async () => {
    getAal.mockResolvedValue({
      data: {
        nextLevel: "aal2",
        currentLevel: "aal2",
        currentAuthenticationMethods: [{ method: "totp", timestamp: NOW / 1000 - 3600 }],
      },
    });
    const res = await deleteAccount(
      request("/api/account/delete", { confirmation: "delete my account" })
    );
    expect(res.status).toBe(403);
    expect(await codeOf(res)).toBe("mfa_required");
    expect(deleteUser).not.toHaveBeenCalled();
  });

  it("does not delete without the typed phrase", async () => {
    const res = await deleteAccount(request("/api/account/delete", { confirmation: "yes" }));
    expect(res.status).toBe(400);
    expect(await codeOf(res)).toBe("confirmation_mismatch");
    expect(deleteUser).not.toHaveBeenCalled();
  });

  it("reports when the service-role key is missing instead of pretending to delete", async () => {
    adminConfigured = false;
    const res = await deleteAccount(
      request("/api/account/delete", { confirmation: "delete my account" })
    );
    expect(res.status).toBe(503);
    expect(await codeOf(res)).toBe("deletion_unavailable");
  });

  it("deletes the verified user (and their avatar) when everything checks out", async () => {
    const current = user({ id: "abc-123" });
    getUser.mockResolvedValue({ data: { user: current }, error: null });
    const res = await deleteAccount(
      request("/api/account/delete", { confirmation: "Eliminar mi cuenta" })
    );
    expect(res.status).toBe(200);
    expect(deleteUser).toHaveBeenCalledWith("abc-123");
    expect(storageRemove).toHaveBeenCalledWith(["abc-123/avatar.webp"]);
  });

  it("never trusts a user id sent in the body", async () => {
    const current = user({ id: "real-user" });
    getUser.mockResolvedValue({ data: { user: current }, error: null });
    await deleteAccount(
      request("/api/account/delete", { confirmation: "delete my account", userId: "someone-else" })
    );
    expect(deleteUser).toHaveBeenCalledWith("real-user");
  });

  it("rate-limits repeated attempts for the same user", async () => {
    const current = user({ id: "spammer" });
    getUser.mockResolvedValue({ data: { user: current }, error: null });
    let last = 0;
    for (let i = 0; i < 10; i += 1) {
      last = (await deleteAccount(request("/api/account/delete", { confirmation: "nope" }))).status;
    }
    expect(last).toBe(429);
  });

  it("changes the password with the current one and revokes other sessions", async () => {
    const res = await changePassword(
      request("/api/account/password", {
        currentPassword: "old-password-123",
        newPassword: "Str0ng&Secret-pass",
      })
    );
    expect(res.status).toBe(200);
    expect(updateUser).toHaveBeenCalledWith({
      password: "Str0ng&Secret-pass",
      current_password: "old-password-123",
    });
    expect(signOut).toHaveBeenCalledWith({ scope: "others" });
  });

  it("refuses weak passwords and a missing current password", async () => {
    const weak = await changePassword(
      request("/api/account/password", { currentPassword: "old-password-123", newPassword: "abc" })
    );
    expect(weak.status).toBe(400);
    const missing = await changePassword(
      request("/api/account/password", { newPassword: "Str0ng&Secret-pass" })
    );
    expect(await codeOf(missing)).toBe("current_password_required");
    expect(updateUser).not.toHaveBeenCalled();
  });

  it("surfaces a wrong current password", async () => {
    updateUser.mockResolvedValue({ error: { code: "current_password_mismatch" } });
    const res = await changePassword(
      request("/api/account/password", {
        currentPassword: "nope-nope-nope",
        newPassword: "Str0ng&Secret-pass",
      })
    );
    expect(res.status).toBe(400);
    expect(await codeOf(res)).toBe("current_password_wrong");
    expect(signOut).not.toHaveBeenCalled();
  });

  it("starts an email change that redirects back to /account", async () => {
    const res = await changeEmail(request("/api/account/email", { email: "new@example.com" }));
    expect(res.status).toBe(200);
    expect(updateUser).toHaveBeenCalledWith(
      { email: "new@example.com" },
      { emailRedirectTo: "https://getlooma.one/auth/callback?next=/account" }
    );
  });

  it("rejects an invalid or unchanged email", async () => {
    const bad = await changeEmail(request("/api/account/email", { email: "nope" }));
    expect(bad.status).toBe(400);
    const same = await changeEmail(request("/api/account/email", { email: "ME@example.com" }));
    expect(same.status).toBe(400);
    expect(updateUser).not.toHaveBeenCalled();
  });
});
