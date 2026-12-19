export type Locale = "es-MX" | "en";

export type AppKey = "docs" | "sheets" | "slides";

export interface NavItem {
  label: string;
  href: string;
  accent?: AppKey;
}

export interface NavDropdownLink {
  id: string;
  label: string;
  description: string;
  href?: string;
  badge?: string;
  meta?: string;
  accent?: AppKey | "star";
}

export interface NavGroupContent {
  label: string;
  statusTag: string;
  items: NavDropdownLink[];
  footerNote?: string;
}

export interface StudioNavPreview {
  label: string;
  statusTag: string;
  headline: string;
  description: string;
  subscriptionNote: string;
  tracks: Array<{
    id: "video" | "image";
    title: string;
    detail: string;
    specs: string;
    capabilities: string[];
  }>;
}

export interface FooterColumn {
  heading: string;
  links: Array<{ label: string; href: string }>;
}

export interface HeroScriptedExample {
  id: string;
  chipLabel: string;
  promptText: string;
  generatedMode?: "preset" | "semantic" | "ai";
  docs: {
    fileName: string;
    heading: string;
    lines: string[];
  };
  sheets: {
    fileName: string;
    columns: [string, string, string];
    rows: Array<[string, string, string]>;
    formulaNote: string;
    chartBars: Array<{ label: string; value: number }>;
  };
  slides: {
    fileName: string;
    deckTitle: string;
    cards: Array<{
      indexLabel: string;
      title: string;
      caption: string;
    }>;
  };
}

export interface HeroOpenSourcePillar {
  id: "free" | "open" | "private" | "platforms";
  value: string;
  label: string;
}

export interface HeroOpenSource {
  badgeLabel: string;
  badgeText: string;
  repoLabel: string;
  repoUrl: string;
  cloneCommand: string;
  copyLabel: string;
  copiedLabel: string;
  promptEyebrow: string;
  pillars: [HeroOpenSourcePillar, HeroOpenSourcePillar, HeroOpenSourcePillar, HeroOpenSourcePillar];
}

export interface HeroContent {
  telemetryIdle: string;
  telemetryWeaving: string;
  telemetryDone: string;
  headline: string;
  /** Trailing fragment of `headline` rendered with the woven-thread accent. */
  headlineAccent: string;
  subheadline: string;
  openSource: HeroOpenSource;
  promptLabel: string;
  promptSubmitLabel: string;
  promptResetLabel: string;
  rotatingPlaceholders: string[];
  examples: HeroScriptedExample[];
  primaryCta: string;
  secondaryCta: string;
  secondaryCtaMeta: string;
  tierLabels: {
    high: string;
    medium: string;
    low: string;
  };
  reducedMotionNote: string;
}

export interface PlanetStop {
  id: AppKey;
  telemetry: string;
  appName: "Looma Docs" | "Looma Sheets" | "Looma Slides";
  headline: string;
  flows: [string, string, string];
}

export interface JourneyContent {
  telemetry: string;
  heading: string;
  scrollHint: string;
  stops: [PlanetStop, PlanetStop, PlanetStop];
  docsDemo: {
    fileName: string;
    promptChip: string;
    originalText: string;
    proposedText: string;
    acceptLabel: string;
    rejectLabel: string;
    resetLabel: string;
    acceptedBadge: string;
    rejectedBadge: string;
  };
  sheetsDemo: {
    fileName: string;
    presets: Array<{
      id: string;
      naturalQuery: string;
      formula: string;
      resultLabel: string;
      resultValue: string;
    }>;
    rows: Array<{ item: string; region: string; amount: string; margin: string }>;
  };
  slidesDemo: {
    fileName: string;
    sourceDocSnippet: string;
    themes: Array<{ id: "obsidian" | "starlight"; label: string }>;
    slides: Array<{ index: string; title: string; subtitle: string; metric: string }>;
  };
}

export interface SharedContextContent {
  telemetry: string;
  heading: string;
  subheadline: string;
  coreMessage: string;
  scenarios: Array<{
    id: "base" | "optimista";
    label: string;
    sheetsTotal: string;
    sheetsDelta: string;
    slideHeadline: string;
    docSummary: string;
  }>;
  threads: Array<{
    id: string;
    label: string;
    detail: string;
  }>;
}

export interface CollaborationContent {
  telemetry: string;
  heading: string;
  subheadline: string;
  docTitle: string;
  docLines: string[];
  sheetTitle: string;
  sheetRows: Array<[string, string, string]>;
  typingLabel: string;
  collaborators: Array<{
    name: string;
    role: string;
    initials: string;
    tone: AppKey;
  }>;
}

export interface DesktopDownloadHubCopy {
  defaultBadge: string;
  defaultNote: string;
  platformLabels: {
    win: string;
    mac: string;
    linux: string;
  };
  installerBadges: {
    exe: string;
    msi: string;
    dmg: string;
    appimage: string;
    deb: string;
    rpm: string;
  };
  individualToggleShow: string;
  individualToggleHide: string;
  individualSubtitle: string;
  directDownloadLabel: string;
  openInHubLabel: string;
  comingSoonLabel: string;
  shaLabel: string;
  copyShaLabel: string;
  copiedShaLabel: string;
  cdnEndpointLabel: string;
}

export interface DesktopContent {
  telemetry: string;
  heading: string;
  subheadline: string;
  capsuleStatus: string;
  windowTitle: string;
  windowBadge: string;
  features: Array<{
    title: string;
    detail: string;
  }>;
  ctaLabel: string;
  versionTag: string;
  requirementsNote: string;
  downloadHub: DesktopDownloadHubCopy;
}

export interface CompatibilityFormat {
  ext: ".docx" | ".xlsx" | ".pptx" | ".pdf" | ".csv";
  targetApp: AppKey | "star";
  appLabel: string;
  note: string;
}

export interface CompatibilityContent {
  telemetry: string;
  heading: string;
  subheadline: string;
  importLabel: string;
  coreLabel: string;
  exportLabel: string;
  honestyNote: string;
  formats: CompatibilityFormat[];
}

export interface PricingTier {
  id: "gratis" | "pro" | "equipo";
  name: string;
  badge?: string;
  highlighted?: boolean;
  description: string;
  monthlyLabel: string;
  annualLabel: string;
  creditsNote: string;
  features: string[];
  ctaLabel: string;
}

export interface PricingContent {
  telemetry: string;
  heading: string;
  subheadline: string;
  billingMonthly: string;
  billingAnnual: string;
  annualHint: string;
  creditsExplainer: string;
  tiers: PricingTier[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqFinalCtaContent {
  telemetry: string;
  heading: string;
  items: FaqItem[];
  finalCta: {
    telemetry: string;
    headline: string;
    subheadline: string;
    promptPlaceholder: string;
    primaryCta: string;
    secondaryCta: string;
    versionTag: string;
    rewindLabel: string;
  };
}

export interface SiteContent {
  locale: Locale;
  meta: {
    title: string;
    description: string;
    domainPlaceholder: string;
    versionPlaceholder: string;
  };
  skipToContent: string;
  brand: {
    suiteName: "Looma One";
    tagline: string;
    apps: {
      docs: "Looma Docs";
      sheets: "Looma Sheets";
      slides: "Looma Slides";
    };
  };
  nav: {
    homeLabel: string;
    apps: NavGroupContent;
    resources: NavGroupContent;
    support: NavGroupContent;
    pricingLabel: string;
    pricingHref: string;
    items: NavItem[];
    studio: StudioNavPreview;
    primaryCta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    mobileMenuTitle: string;
  };
  hero: HeroContent;
  journey: JourneyContent;
  sharedContext: SharedContextContent;
  collaboration: CollaborationContent;
  desktop: DesktopContent;
  compatibility: CompatibilityContent;
  pricing: PricingContent;
  faqFinalCta: FaqFinalCtaContent;
  footer: {
    telemetryStamp: string;
    statusText: string;
    description: string;
    columns: FooterColumn[];
    legalNote: string;
    copyright: string;
  };
}
