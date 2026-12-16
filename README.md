<div align="center">

<a href="https://getlooma.one">
  <img src="public/assets/og/looma-one-social-preview.png" alt="Looma One — Your entire workspace, woven in real time." width="100%" />
</a>

<br />
<br />

<img src="public/assets/brand/web/looma-one-brand.svg" alt="Looma One Brand Emblem" width="84" height="84" />

# Looma One — Official Website

**Your entire workspace, woven in real time.**

The official web platform, interactive product showcase, bilingual documentation hub, and desktop distribution portal for **Looma One** — the local-first, open-source productivity suite built by **[Boxode](https://github.com/boxode)**.

<p>
  <a href="https://getlooma.one"><img src="https://img.shields.io/badge/Website-getlooma.one-FFF4E0?style=flat-square&labelColor=080A0F" alt="Website" /></a>
  <a href="https://github.com/boxode/looma-one-website/actions/workflows/ci.yml"><img src="https://img.shields.io/badge/CI-GitHub%20Actions-10B981?style=flat-square&logo=githubactions&logoColor=white&labelColor=080A0F" alt="CI Status" /></a>
  <img src="https://img.shields.io/badge/Next.js-16.5-EDEFF5?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=080A0F" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19.3-22D3EE?style=flat-square&logo=react&logoColor=22D3EE&labelColor=080A0F" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7.0-3B82F6?style=flat-square&logo=typescript&logoColor=3B82F6&labelColor=080A0F" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=38BDF8&labelColor=080A0F" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Vitest-48%20tests-A3E635?style=flat-square&logo=vitest&logoColor=A3E635&labelColor=080A0F" alt="Vitest" />
  <img src="https://img.shields.io/badge/Built%20by-Boxode-F97316?style=flat-square&labelColor=080A0F" alt="Built by Boxode" />
</p>

[Live Website](https://getlooma.one) · [Looma One Desktop](https://getlooma.one/apps/desktop) · [Pricing & AI Credits](https://getlooma.one/pricing) · [FAQ](https://getlooma.one/faq) · [Contact](https://getlooma.one/contact)

</div>

---

## Why Looma One Exists

Modern productivity software is fragmented, cloud-locked, and increasingly opaque:

- **Siloed apps & endless copy-paste**: Writing a brief in one tool, modeling numbers in a second, building slides in a third, and signing PDFs in a fourth forces teams to manually copy data across disconnected files.
- **Forced cloud lock-in**: Sensitive drafts, financial models, and contracts are pushed to remote servers just to open or edit a document—breaking offline workflows and raising compliance risks.
- **Heavy browser wrappers**: Electron-based clones consume gigabytes of RAM for basic editing tasks.

**Looma One** was created by **Boxode** to solve all three problems from first principles:

1. **One shared live memory** across **Docs**, **Sheets**, **Slides**, and **PDF**—when a figure or section changes, linked deliverables stay coherent automatically.
2. **Native Rust + Tauri v2 desktop speed** with a local-first OpenXML engine (`.docx`, `.xlsx`, `.pptx`, `.pdf`) that works 100% offline.
3. **Transparent AI on your terms**: run **Local AI** on `127.0.0.1` tuned to your RAM/CPU, connect **Model Context Protocol (MCP)** servers, **Bring Your Own Key (BYOK)**, or use **Looma Studio** cloud credits with zero forced subscriptions.

---

## Purpose of This Repository

`looma-one-website` is the public web presence and distribution front-end for the Looma One ecosystem at **[getlooma.one](https://getlooma.one)**. It serves four primary roles:

1. **Interactive Product Demonstration**: Lets visitors test the **Command Loom** live in the Hero (`/api/weave`) and explore interactive workbenches for all 5 Looma applications without creating an account.
2. **Desktop Distribution Portal**: Delivers official Windows (`.exe` NSIS & `.msi` WiX) and macOS (`.dmg`) installers backed by a structured CDN catalog (`cdn.getlooma.one`).
3. **Account & Looma Studio Gateway**: Provides hardened PKCE authentication (`/login`, `/signup`, `/auth/callback`) with **Google**, **Microsoft**, and **GitHub** OAuth via Supabase Auth.
4. **Trust, Legal & Bilingual Documentation**: Hosts full English (default) and Spanish (`es-MX`) experiences including corporate-grade Terms of Service, Privacy Policy (GDPR / CCPA / LFPDPPP), FAQ, and transparent AI credit pricing.

---

## The Looma Suite

<div align="center">

|                                                 Emblem                                                 | Application                                          | Purpose                                                                         | Desktop Formats                           |    Status     |
| :----------------------------------------------------------------------------------------------------: | :--------------------------------------------------- | :------------------------------------------------------------------------------ | :---------------------------------------- | :-----------: |
|  <img src="public/assets/brand/launcher/looma-one-logo.svg" width="36" height="36" alt="Looma One" />  | **[Looma One](https://getlooma.one/apps/desktop)**   | Unified desktop suite manager & offline launcher                                | Windows (`.exe`, `.msi`) · macOS (`.dmg`) | **Available** |
|   <img src="public/assets/brand/apps/looma-docs-logo.svg" width="36" height="36" alt="Looma Docs" />   | **[Looma Docs](https://getlooma.one/apps/docs)**     | Native Rust + Tauri v2 word processor with OpenXML `.docx`, Local AI & MCP      | Windows (`.exe`, `.msi`) · macOS (`.dmg`) | **Available** |
| <img src="public/assets/brand/apps/looma-sheets-logo.svg" width="36" height="36" alt="Looma Sheets" /> | **[Looma Sheets](https://getlooma.one/apps/sheets)** | Natural-language spreadsheets with live linked ranges (`.xlsx`, `.csv`)         | Windows (`.exe`, `.msi`) · macOS (`.dmg`) | _Coming Soon_ |
| <img src="public/assets/brand/apps/looma-slides-logo.svg" width="36" height="36" alt="Looma Slides" /> | **[Looma Slides](https://getlooma.one/apps/slides)** | Executive decks synchronized with Docs briefs & Sheets ranges (`.pptx`, `.pdf`) | Windows (`.exe`, `.msi`) · macOS (`.dmg`) | _Coming Soon_ |
|    <img src="public/assets/brand/apps/looma-pdf-logo.svg" width="36" height="36" alt="Looma PDF" />    | **[Looma PDF](https://getlooma.one/apps/pdf)**       | Native PDF editing, permanent redaction, SHA-256 signatures & offline OCR       | Windows (`.exe`, `.msi`) · macOS (`.dmg`) | _Coming Soon_ |

</div>

---

## Key Website Features

- **Live Hero Command Loom (`/api/weave`)**: Type any project prompt or pick a preset to watch Looma One weave Docs, Sheets, and Slides simultaneously along an orthogonal circuit bus with per-card completion glow.
- **Interactive 5-App Workbenches (`/apps/[slug]`)**: Hands-on browser simulations for Docs (AI diff review), Sheets (live formulas), Slides (deck preview), PDF (redaction & SHA-256 verification), and Looma One Desktop (offline queue & autosync).
- **Dual Windows Distribution (`.exe` + `.msi`)**: Equal-height Desktop Offline Console + full-width standalone installers table synced to the user's detected OS (`Windows` / `macOS`).
- **Hardware-Adaptive Three.js Cosmic Scenes**: Automatically detects GPU/CPU tier (`high`, `medium`, `low`) and `prefers-reduced-motion` to scale particle counts, bloom post-processing, or fall back to lightweight 2D canvas rendering—pausing automatically when tabs are hidden.
- **Bilingual Internationalization (EN Default + ES)**: Instant live switching between English and Spanish (`es-MX`) across all routes, metadata, legal pages, and interactive controls, persisted via `localStorage` and `looma-locale` cookie.
- **Hardened Authentication & Security Headers**: PKCE OAuth flow (`Google`, `Microsoft`, `GitHub`) + email/password via Supabase Auth, open-redirect protection on `/auth/callback`, and strict HTTP security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`).

---

## Architecture (Screaming Architecture)

The codebase is organized by **business domain** rather than generic technical buckets:

```text
looma-one-website/
├── .github/
│   └── workflows/
│       └── ci.yml                       # Automated typecheck, Vitest suites & production build
├── public/
│   ├── assets/
│   │   ├── brand/
│   │   │   ├── web/                     # Official Looma One web brand SVG
│   │   │   ├── launcher/                # Looma One desktop installer icon SVG
│   │   │   └── apps/                    # Looma Docs, Sheets, Slides & PDF SVG emblems
│   │   └── og/                          # Static 1280x640 social preview & README banner
│   └── cdn/
│       └── catalog/apps.json            # Public desktop release manifest
├── src/
│   ├── app/                             # Thin Next.js App Router entrypoints & SEO routes
│   │   ├── page.tsx                     # Home (/)
│   │   ├── apps/[slug]/page.tsx         # Product pages (/apps/docs|sheets|slides|pdf|desktop)
│   │   ├── pricing/page.tsx             # Plans, AI credit packs & BYOK simulator
│   │   ├── faq/page.tsx                 # Corporate & technical FAQ
│   │   ├── privacy/page.tsx             # Privacy Policy (GDPR / CCPA / LFPDPPP)
│   │   ├── terms/page.tsx               # Terms of Service
│   │   ├── contact/page.tsx             # Support & community channels
│   │   ├── login/ & signup/             # Supabase PKCE authentication portals
│   │   ├── auth/callback & signout/     # OAuth PKCE exchange & session sign-out
│   │   ├── api/weave/route.ts           # Live Hero semantic & AI weave endpoint
│   │   ├── opengraph-image.tsx          # Dynamic 1200x630 Open Graph card
│   │   ├── twitter-image.tsx            # Dynamic 1200x630 Twitter/X card
│   │   ├── manifest.ts                  # Web App Manifest (/manifest.webmanifest)
│   │   ├── robots.ts & sitemap.ts       # Search engine directives & XML sitemap
│   ├── features/                        # Domain-driven feature modules
│   │   ├── landing/                     # Hero, Shared Context, Journey, Collaboration, Compatibility
│   │   ├── suite-apps/                  # App showcase pages & 5 interactive workbenches
│   │   ├── desktop-distribution/        # CDN catalog hydration, OS console & installers table
│   │   ├── pricing/                     # Billing toggle, credit yield calculator & model matrix
│   │   ├── auth/                        # Auth forms, OAuth providers & adaptive cosmic backdrop
│   │   └── trust-and-support/           # FAQ filters, legal documents & Discord support panel
│   └── shared/                          # Cross-cutting UI, layout, Three.js & utilities
│       ├── layout/                      # Navbar, Drawers, Footer, LocaleProvider, SmoothScroll
│       ├── ui/                          # Brand marks (LoomaMarks) & reusable primitives
│       ├── three/                       # Adaptive starfield & 2D low-power fallback
│       └── lib/                         # Asset registry, analytics, quality-tier & Supabase clients
└── tests/                               # Categorized Vitest suite (12 files, 48 tests)
    ├── assets/                          # Public folder structure & catalog integrity
    ├── lib/                             # CDN helpers, weave synthesizer & domain utilities
    ├── api/                             # /api/weave & /auth/callback security checks
    ├── seo/                             # robots.ts & sitemap.ts verification
    ├── components/                      # Layout, i18n, auth, pricing & app workbenches
    ├── pages/                           # Full bilingual page smoke tests
    └── e2e/                             # End-to-end interactive user journeys
```

---

## Tech Stack

| Layer               | Technology                                                               |
| :------------------ | :----------------------------------------------------------------------- |
| **Framework**       | Next.js 16 (App Router, Cache Components, Turbopack)                     |
| **UI & Styling**    | React 19, Tailwind CSS 4, Lucide Icons, Motion, GSAP, Lenis              |
| **3D & Graphics**   | Three.js, React Three Fiber, Drei, Postprocessing (hardware-adaptive)    |
| **Authentication**  | Supabase Auth (`@supabase/ssr`, `@supabase/supabase-js`) with PKCE OAuth |
| **Language**        | TypeScript 7 (strict `tsc --noEmit`)                                     |
| **Testing & CI**    | Vitest 5, Testing Library, JSDOM, GitHub Actions                         |
| **Package Manager** | pnpm 12 (Node.js 24+)                                                    |

---

## Getting Started

### Prerequisites

- **Node.js** `>= 22` (developed on Node `24.x`)
- **pnpm** `>= 10` (`corepack enable`)

### 1. Clone & Install

```bash
git clone https://github.com/boxode/looma-one-website.git
cd looma-one-website
pnpm install
```

### 2. Configure Environment Variables

Create a `.env.local` file at the project root:

| Variable                        | Required | Description                                                                                            |
| :------------------------------ | :------: | :----------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`          | Optional | Canonical origin (defaults to `https://getlooma.one`)                                                  |
| `NEXT_PUBLIC_CDN_URL`           | Optional | Release CDN origin (defaults to `https://cdn.getlooma.one`)                                            |
| `NEXT_PUBLIC_SUPABASE_URL`      | For Auth | Supabase project URL for `/login` and `/signup`                                                        |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For Auth | Supabase publishable anon key                                                                          |
| `OPENAI_API_KEY`                | Optional | Enables live LLM synthesis on `/api/weave` (falls back cleanly to local semantic synthesis when unset) |

### 3. Run Locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command                | Description                                          |
| :--------------------- | :--------------------------------------------------- |
| `pnpm dev`             | Start the Next.js development server                 |
| `pnpm build`           | Build the production bundle                          |
| `pnpm start`           | Serve the production build locally                   |
| `pnpm typecheck`       | Run TypeScript strict type checking (`tsc --noEmit`) |
| `pnpm test`            | Run Vitest in watch mode                             |
| `pnpm test:run`        | Run the full categorized test suite once             |
| `pnpm test:assets`     | Verify `public/` catalog & asset integrity           |
| `pnpm test:lib`        | Run domain library & CDN helper unit tests           |
| `pnpm test:api`        | Run `/api/weave` and `/auth/callback` route tests    |
| `pnpm test:seo`        | Run `robots.ts` and `sitemap.ts` SEO tests           |
| `pnpm test:components` | Run UI component & interactive workbench tests       |
| `pnpm test:pages`      | Run bilingual page smoke tests                       |
| `pnpm test:e2e`        | Run end-to-end user journey tests                    |

---

## Security & Hardening

Configured in `next.config.ts` and `src/app/auth/`:

- Strict HTTP response headers: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
- `poweredByHeader: false` to avoid framework fingerprinting.
- PKCE OAuth code exchange with strict same-origin open-redirect validation on `/auth/callback`.
- Permanent 308 redirects for legacy localized paths to canonical English routes.

---

## Contributing & Community

Contributions, bug reports, and UI/accessibility improvements are welcome!

1. Fork the repository under your GitHub account.
2. Create a feature branch (`git checkout -b feat/your-improvement`).
3. Ensure `pnpm typecheck`, `pnpm test:run`, and `pnpm build` pass cleanly.
4. Open a Pull Request targeting `main`.

---

<div align="center">

Built with precision by **[Boxode](https://github.com/boxode)** · **[getlooma.one](https://getlooma.one)**

</div>
