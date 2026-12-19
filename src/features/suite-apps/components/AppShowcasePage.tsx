"use client";

import { useLocale } from "@/shared/layout/LocaleProvider";
import { AppDownloadsSection } from "@/features/desktop-distribution/components/AppDownloadsSection";
import {
  getArtifactsForOs,
  getCdnCatalog,
  getCdnEntryBySlug,
} from "@/features/desktop-distribution/lib/cdn";
import { getAppPage, getSiblingApps, type AppPageData } from "@/features/suite-apps/content/apps";
import { trackAnalyticsEvent } from "@/shared/lib/analytics";
import { AppCapabilityMatrix } from "./AppCapabilityMatrix";
import { ShowcaseCoordinateRail } from "./showcase/ShowcaseCoordinateRail";
import { ShowcaseFamilyDirectory } from "./showcase/ShowcaseFamilyDirectory";
import { ShowcaseHero } from "./showcase/ShowcaseHero";
import { ShowcaseInstrumentStage } from "./showcase/ShowcaseInstrumentStage";
import { ShowcaseLaunchBand } from "./showcase/ShowcaseLaunchBand";
import { ShowcaseSpecLedger } from "./showcase/ShowcaseSpecLedger";
import { ShowcaseSystemRequirements } from "./showcase/ShowcaseSystemRequirements";

interface AppShowcasePageProps {
  app: AppPageData;
  siblings: AppPageData[];
}

/**
 * 2026 Swiss Editorial × Tactile Instrument Showcase (/apps/[slug]):
 * Built on 1px structural hairlines, registration crosshairs, full-width OS software canvas,
 * warm archival paper polarity flip (#F2EFE9), and ruled architectural ledgers.
 */
export function AppShowcasePage({
  app: initialApp,
  siblings: initialSiblings,
}: AppShowcasePageProps) {
  const { locale, isSpanish } = useLocale();
  const app = getAppPage(initialApp.slug, locale) ?? initialApp;
  const siblings = getSiblingApps(app.slug, locale) ?? initialSiblings;
  const isOrbitalApp = app.slug === "docs" || app.slug === "sheets" || app.slug === "slides";
  const cdnEntry = getCdnEntryBySlug(app.slug);
  const isInstallerAvailable = cdnEntry?.status === "available";
  const windowsInstallers = cdnEntry ? getArtifactsForOs(cdnEntry, "win-x64") : [];

  function handleInstallerClick(installerType: string) {
    trackAnalyticsEvent({
      name: "cta_windows_click",
      properties: { appId: cdnEntry?.id ?? app.slug, platform: "win-x64", installerType },
    });
  }

  return (
    <main
      id="main-content"
      className="relative z-(--z-content) flex-1 overflow-x-clip bg-[#07080B] text-[#EDEFF5]"
    >
      {/* Subtle precision drafting grid behind hero only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-155 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <ShowcaseCoordinateRail app={app} isSpanish={isSpanish} />
      <ShowcaseHero
        app={app}
        isSpanish={isSpanish}
        isOrbitalApp={isOrbitalApp}
        showStandaloneHint={Boolean(cdnEntry) && app.slug !== "desktop"}
      />
      <ShowcaseInstrumentStage app={app} isSpanish={isSpanish} />

      {/* 4. Polarity Reverse Band — Tactile Archival Paper Folio (#F2EFE9) */}
      <AppCapabilityMatrix
        slug={app.slug}
        eyebrow={app.featuresSection.eyebrow}
        title={app.featuresSection.title}
        subtitle={app.featuresSection.subtitle}
        items={app.featuresSection.items}
        paperAccentHex={app.paperAccentHex}
      />

      <ShowcaseSpecLedger app={app} />
      {cdnEntry && (
        <AppDownloadsSection
          entry={cdnEntry}
          launcher={getCdnCatalog().launcher}
          appName={app.name}
          accentHex={app.accentHex}
          isLauncherPage={app.slug === "desktop"}
        />
      )}
      <ShowcaseSystemRequirements app={app} />
      <ShowcaseLaunchBand
        app={app}
        isSpanish={isSpanish}
        isInstallerAvailable={isInstallerAvailable}
        windowsInstallers={windowsInstallers}
        onInstallerClick={handleInstallerClick}
      />
      <ShowcaseFamilyDirectory siblings={siblings} isSpanish={isSpanish} />
    </main>
  );
}
