import { enContent } from "./en";
import { esMXContent } from "./es-MX";
import type { Locale, SiteContent } from "./types";

export const DEFAULT_LOCALE: Locale = "en";
export const SUPPORTED_LOCALES: readonly Locale[] = ["en", "es-MX"] as const;

const DICTIONARIES: Record<Locale, SiteContent> = {
  "en": enContent,
  "es-MX": esMXContent,
};

export function normalizeLocale(value?: string | null): Locale {
  if (!value) return DEFAULT_LOCALE;
  const lower = value.toLowerCase();
  if (lower.startsWith("es")) return "es-MX";
  return "en";
}

export function getSiteContent(locale: Locale = DEFAULT_LOCALE): SiteContent {
  return DICTIONARIES[locale] ?? enContent;
}

export type {
  AppKey,
  CollaborationContent,
  CompatibilityContent,
  CompatibilityFormat,
  DesktopContent,
  DesktopDownloadHubCopy,
  FaqFinalCtaContent,
  FaqItem,
  FooterColumn,
  HeroContent,
  HeroOpenSource,
  HeroOpenSourcePillar,
  HeroScriptedExample,
  JourneyContent,
  Locale,
  NavDropdownLink,
  NavGroupContent,
  NavItem,
  PlanetStop,
  PricingContent,
  PricingTier,
  SharedContextContent,
  SiteContent,
  StudioNavPreview,
} from "./types";
