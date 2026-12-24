/**
 * Centralized registry of static public assets under `public/`.
 * Keep every static path declared here so asset integrity tests verify disk presence.
 */

export const ASSET_VERSION = "10";

const withVersion = (path: string) => `${path}?v=${ASSET_VERSION}`;

export const PUBLIC_ASSET_PATHS = {
  brand: {
    web: {
      loomaOneBrandLogo: "/assets/brand/web/looma-one-brand.svg",
    },
    launcher: {
      loomaOneLogo: "/assets/brand/launcher/looma-one-logo.svg",
    },
    apps: {
      docsLogo: "/assets/brand/apps/looma-docs-logo.svg",
      sheetsLogo: "/assets/brand/apps/looma-sheets-logo.svg",
      slidesLogo: "/assets/brand/apps/looma-slides-logo.svg",
      pdfLogo: "/assets/brand/apps/looma-pdf-logo.svg",
      argusZeroLogo: "/assets/brand/apps/argus-zero-logo.svg",
    },
  },
  og: {
    socialPreview: "/assets/og/looma-one-social-preview.png",
  },
  favicon: {
    ico: "/favicon/favicon.ico",
    png16: "/favicon/favicon-16x16.png",
    png32: "/favicon/favicon-32x32.png",
    png96: "/favicon/favicon-96x96.png",
    appleTouch: "/favicon/apple-touch-icon.png",
    mstile150: "/favicon/mstile-150x150.png",
    pwa192: "/favicon/web-app-manifest-192x192.png",
    pwa512: "/favicon/web-app-manifest-512x512.png",
    pwaMaskable512: "/favicon/web-app-manifest-maskable-512x512.png",
  },
  pressKit: {
    archive: "/assets/press-kit/looma-one-press-kit.zip",
    svgBrand: "/assets/press-kit/svg/looma-one-brand.svg",
    svgStarInk: "/assets/press-kit/svg/looma-star-ink.svg",
    svgStarStarlight: "/assets/press-kit/svg/looma-star-starlight.svg",
    pngBrand: "/assets/press-kit/png/looma-one-brand-1024.png",
  },
  cdn: {
    appsCatalog: "/cdn/catalog/apps.json",
  },
} as const;

export const PUBLIC_ASSETS = {
  brand: {
    web: {
      loomaOneBrandLogo: withVersion(PUBLIC_ASSET_PATHS.brand.web.loomaOneBrandLogo),
    },
    launcher: {
      loomaOneLogo: withVersion(PUBLIC_ASSET_PATHS.brand.launcher.loomaOneLogo),
    },
    apps: {
      docs: withVersion(PUBLIC_ASSET_PATHS.brand.apps.docsLogo),
      sheets: withVersion(PUBLIC_ASSET_PATHS.brand.apps.sheetsLogo),
      slides: withVersion(PUBLIC_ASSET_PATHS.brand.apps.slidesLogo),
      pdf: withVersion(PUBLIC_ASSET_PATHS.brand.apps.pdfLogo),
      argusZero: withVersion(PUBLIC_ASSET_PATHS.brand.apps.argusZeroLogo),
    },
  },
  favicon: {
    ico: withVersion(PUBLIC_ASSET_PATHS.favicon.ico),
    png16: withVersion(PUBLIC_ASSET_PATHS.favicon.png16),
    png32: withVersion(PUBLIC_ASSET_PATHS.favicon.png32),
    png96: withVersion(PUBLIC_ASSET_PATHS.favicon.png96),
    appleTouch: withVersion(PUBLIC_ASSET_PATHS.favicon.appleTouch),
    pwa192: withVersion(PUBLIC_ASSET_PATHS.favicon.pwa192),
    pwa512: withVersion(PUBLIC_ASSET_PATHS.favicon.pwa512),
    pwaMaskable512: withVersion(PUBLIC_ASSET_PATHS.favicon.pwaMaskable512),
  },
  og: {
    socialPreview: withVersion(PUBLIC_ASSET_PATHS.og.socialPreview),
  },
  cdn: {
    appsCatalog: PUBLIC_ASSET_PATHS.cdn.appsCatalog,
  },
} as const;
