/**
 * Centralized registry of static public assets under `public/`.
 * Keep every static path declared here so asset integrity tests verify disk presence.
 */

export const ASSET_VERSION = "9";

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
    },
  },
  og: {
    socialPreview: "/assets/og/looma-one-social-preview.png",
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
    },
  },
  og: {
    socialPreview: withVersion(PUBLIC_ASSET_PATHS.og.socialPreview),
  },
  cdn: {
    appsCatalog: PUBLIC_ASSET_PATHS.cdn.appsCatalog,
  },
} as const;
