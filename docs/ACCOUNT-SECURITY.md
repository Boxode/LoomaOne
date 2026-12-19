# Account security

Looma One accounts hold Studio credits and connect to Looma Docs, so they are treated as valuable.
This document says what the code enforces and what **must be switched on in the Supabase dashboard**,
because the dashboard settings are part of the protection and cannot be changed from this repo.

## What the code enforces

| Area                  | Behaviour                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sign-in               | Email + password or Google/Microsoft/GitHub (OAuth 2.0 + PKCE). Passwords need 12+ characters.                                                                                                                                                                                                                                                                                                      |
| Two-step verification | TOTP authenticator app (`features/account/components/MfaSection.tsx`). After a password **or OAuth** sign-in, an account with a verified factor is held at AAL1 and must pass `MfaChallengeForm` (login page, or `/auth/callback` → `/login?mfa=1`). `/account` redirects to that step until AAL2.                                                                                                  |
| Sensitive actions     | Deleting the account, changing the password and changing the email go through `/api/account/*`. `server/guard.ts` requires: same-origin request, JSON body under 4 KB, a user verified with Supabase (`getUser`, never a decoded cookie), a per-user rate limit, a sign-in no older than 15 minutes, and—when 2FA is on—an authenticator code verified in the last 5 minutes (`lib/fresh-auth.ts`). |
| Password change       | Requires the current password (verified by Supabase), then revokes every other session.                                                                                                                                                                                                                                                                                                             |
| Email change          | Never edits the address directly. With _Secure email change_ on, both the old and new inbox must confirm.                                                                                                                                                                                                                                                                                           |
| Account deletion      | Typed confirmation phrase (`delete my account` / `eliminar mi cuenta`), fresh sign-in, fresh 2FA code, then `auth.admin.deleteUser` with the service-role key (server only). The avatar file is removed too.                                                                                                                                                                                        |
| Profile               | Name is normalised and validated; the avatar is decoded and re-encoded to a 256 px WebP in the browser, so EXIF and hidden payloads are dropped. Avatars render only from allow-listed hosts (CSP `img-src`).                                                                                                                                                                                       |
| Sessions              | "Sign out other sessions" revokes every refresh token except the current one.                                                                                                                                                                                                                                                                                                                       |
| Pages                 | `/account`, `/login` and `/api/account/*` are `Cache-Control: private, no-store` and `noindex`; `robots.txt` disallows them.                                                                                                                                                                                                                                                                        |

## Supabase dashboard checklist

Authentication → …

1. **Multi-factor** → enable **TOTP** (enrol _and_ verify).
2. **Sign In / Providers → Email**: enable **Secure email change**, **Secure password change** and
   **Require current password when updating**; set **Minimum password length = 12**; enable
   **Prevent use of leaked passwords** (Pro plan).
3. **Email notifications** (Authentication → Emails): turn on the security notifications —
   password changed, email changed, MFA factor enrolled/unenrolled, identity linked/unlinked —
   and review the _Reset password_ and _Change email_ templates. Use your own SMTP provider
   (the built-in mailer is rate-limited and meant for testing).
4. **Attack protection**: enable **CAPTCHA** (Cloudflare Turnstile fits this stack) for sign-in,
   sign-up and password reset, and keep the default per-IP rate limits.
5. **Sessions** (Pro): set a **time-box** (e.g. 30 days) and an **inactivity timeout**; keep
   **Detect and revoke potentially compromised refresh tokens** on.
6. **URL configuration**: Site URL = `https://getlooma.one`; allow-list only
   `https://getlooma.one/auth/callback` (plus your local dev URL).
7. **Run the migration** `supabase/migrations/20261218000000_avatars_bucket.sql` (avatar bucket + RLS).
8. **Secrets**: set `SUPABASE_SERVICE_ROLE_KEY` as a server secret
   (`wrangler secret put SUPABASE_SERVICE_ROLE_KEY`). It is read only by
   `features/account/server/admin-client.ts` and must never use the `NEXT_PUBLIC_` prefix.

> If you turn on CAPTCHA, the login and signup forms must also send a Turnstile token
> (`options.captchaToken`). That widget is not wired in yet.

## Known limits

- **No recovery codes.** Supabase Auth does not issue backup codes. The UI tells people to keep the
  setup key in a password manager and to add a second device. A user who loses their only
  authenticator cannot sign in without a manual reset by you.
- **Rate limiting is per isolate.** `lib/rate-limit.ts` brakes abuse of our own routes, but on a
  serverless edge it is not global. Supabase's server-side limits and the 15-minute freshness
  requirement are the real backstops.
- **Billing needs Polar configured.** Without `POLAR_ACCESS_TOKEN` the subscription card says billing
  is not connected instead of showing buttons that do nothing.
- **`user_metadata` is user-editable.** Name and avatar URL live there; never use them for
  authorisation.
