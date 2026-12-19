# Architecture — Screaming Architecture for Looma One

The `src/` tree names the **product domains**, not the framework. Open `src/features/` and
you read what Looma One _is_: authentication, a landing experience, pricing, the suite apps
(Docs / Sheets / Slides / PDF), desktop distribution, and trust & support.

```
src/
├─ app/                  Next.js routing only: thin pages, route handlers, metadata
├─ features/             One folder per business domain (vertical slices)
│  └─ <feature>/
│     ├─ components/     UI (presentational; split into sub-folders per section)
│     ├─ hooks/          Stateful logic extracted from components (use*.ts)
│     ├─ lib/            Pure domain logic (no React) — easy to unit-test
│     ├─ content/        Copy & static data (en / es-MX)
│     ├─ server/         Server-only code (provider calls, rate limiting)
│     ├─ three/          WebGL scenes owned by this feature
│     └─ index.ts        Public API — other features import only from here
└─ shared/               Domain-agnostic building blocks
   ├─ ui/                Design-system primitives
   ├─ layout/            App shell (Navbar, Footer, providers)
   ├─ three/             Reusable WebGL helpers
   ├─ lib/               Utilities (+ `security/` request guards)
   └─ styles/            Design tokens
```

## Rules

1. `app/` contains no business logic — it composes feature components.
2. A component that exceeds ~150–200 lines must be split: logic → `hooks/`, pure
   computation → `lib/`, copy → `content/`, repeated markup → sub-components.
3. Features talk to each other through their `index.ts` only; `shared/` never imports from
   `features/` (except shared content types).
4. Route Handlers validate input (size, shape, origin) using `shared/lib/security`.

## Security posture (summary)

- CSP drops `unsafe-eval` in production; browser `connect-src` is limited to self, the CDN and
  Supabase (LLM providers are called server-side only).
- `/auth/callback` sanitises `next` (blocks `//`, `/\`, control chars); `/auth/signout`
  rejects cross-origin POSTs; `/api/weave` enforces body size, same-origin, spoof-resistant
  per-IP and global rate limits, HTTPS-only provider endpoints.
- Remaining recommendation: nonce-based CSP (needs a `proxy.ts` + dynamic rendering) to remove
  `unsafe-inline`, and an edge (Cloudflare) rate-limit rule for `/api/weave`.

## Newsroom and Press Kit

- `src/features/newsroom/`: the blog. Posts are typed, bilingual data in `content/posts.ts`
  (allow-listed block types, rendered by `PostBody`, never raw HTML). `lib/posts.ts` holds
  sorting, TOC, related/adjacent posts and reading time. Routes: `/blog`, `/blog/[slug]`,
  `/blog/rss.xml`. To publish, add a `Post` entry; the sitemap, RSS and static params follow.
- `src/features/press-kit/`: `/press-kit`. Palette, logos and boilerplate live in `content/`
  (plain data, no path aliases). Assets are in `public/assets/press-kit/` and the downloadable
  `looma-one-press-kit.zip` bundles them with `palette.json`, `tokens.css` and the boilerplate text.
  If you change the palette, logos or boilerplate, rebuild the zip.
- `src/shared/layout/editorial/`: shared frame (`BlueprintBackdrop`, `PageCoordinateStrip`,
  `EditorialHero`, `SectionHeading`) used by the legal pages, blog and press kit.

## Account and security

- `src/features/account/`: `/account` (profile, two-step verification, password, email, sessions,
  subscription placeholder, delete account). Pure rules live in `lib/` (`account-validation`,
  `fresh-auth`, `rate-limit`), server-only code in `server/` (`guard`, `admin-client`,
  `account-context`), and the sensitive routes in `src/app/api/account/{delete,password,email}`.
- `src/features/billing/`: Polar.sh integration (`server/polar-client`, `server/polar-subscriptions`,
  pure `lib/subscription-summary`). Used only by `/api/account/subscription`; see `docs/BILLING.md`.
- `features/auth` owns sign-in and the second-factor challenge (`MfaChallengeForm`, `lib/mfa`).
- See `docs/ACCOUNT-SECURITY.md` for what is enforced in code versus what must be enabled in the
  Supabase dashboard.
