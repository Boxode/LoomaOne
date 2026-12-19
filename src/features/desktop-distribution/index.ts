export { DesktopDownloadHub } from "./components/DesktopDownloadHub";
export { DesktopStandaloneTable } from "./components/DesktopStandaloneTable";
export { DesktopOfflineSection } from "./components/DesktopOfflineSection";
export {
  detectClientPlatform,
  formatFileSize,
  getArtifactForPlatform,
  getArtifactsForOs,
  getCdnBaseUrl,
  getCdnCatalog,
  getCdnEntryBySlug,
  getPortableArtifacts,
  hydrateCdnCatalog,
  resolveCdnUrl,
  type AppAvailability,
  type CatalogAccent,
  type CdnArtifact,
  type CdnArtifactRaw,
  type CdnCatalog,
  type CdnCatalogRaw,
  type CdnEntry,
  type CdnEntryRaw,
  type OsTabId,
  type PlatformId,
} from "./lib/cdn";
export { useDetectedOs } from "./hooks/useDetectedOs";
export { detectDesktopOs, type DesktopOs, type DetectedOs } from "./lib/platform-detect";
export { AppDownloadsSection } from "./components/AppDownloadsSection";
