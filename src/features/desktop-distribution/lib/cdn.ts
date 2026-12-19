import { detectDesktopOs, readNavigatorSignals } from "./platform-detect";
import rawCatalog from "@/features/desktop-distribution/data/cdn-catalog.json";

export type PlatformId =
  | "win-x64"
  | "win-x64-exe"
  | "win-x64-portable"
  | "win-arm64-portable"
  | "mac-universal"
  | "linux-x64-appimage"
  | "linux-x64-deb"
  | "linux-x64-rpm";
export type OsTabId = "win-x64" | "mac-universal" | "linux-x64";
export type AppAvailability = "available" | "coming_soon";
export type CatalogAccent = "star" | "docs" | "sheets" | "slides" | "pdf";

export interface CdnArtifactRaw {
  path: string;
  fileName: string;
  installerType: string;
  sizeBytes: number;
  sha256: string;
  requirements: string;
}

export interface CdnArtifact extends CdnArtifactRaw {
  url: string;
}

export interface CdnEntryRaw {
  id: string;
  name: string;
  description?: string;
  descriptionEs?: string;
  tagline?: string;
  version: string;
  status: AppAvailability;
  accent: CatalogAccent;
  deepLink: string;
  /** `owner/repo` that publishes this app's GitHub Releases. When set, downloads come from there. */
  repo?: string;
  /** Git tag of the release the artifacts belong to (e.g. `v0.1.0`). */
  tag?: string;
  platforms: Partial<Record<PlatformId, CdnArtifactRaw>>;
}

export interface CdnEntry {
  id: string;
  name: string;
  description?: string;
  descriptionEs?: string;
  tagline?: string;
  version: string;
  status: AppAvailability;
  accent: CatalogAccent;
  deepLink: string;
  repo?: string;
  tag?: string;
  platforms: Partial<Record<PlatformId, CdnArtifact>>;
}

export interface CdnCatalogRaw {
  schemaVersion: number;
  cdnBaseUrl: string;
  updatedAt: string;
  launcher: CdnEntryRaw;
  apps: CdnEntryRaw[];
}

export interface CdnCatalog {
  schemaVersion: number;
  cdnBaseUrl: string;
  updatedAt: string;
  manifestUrl: string;
  launcher: CdnEntry;
  apps: CdnEntry[];
}

/** Normalized CDN origin configured via `NEXT_PUBLIC_CDN_URL` or catalog default. */
export function getCdnBaseUrl(fallback = "https://cdn.getlooma.one"): string {
  const raw = process.env.NEXT_PUBLIC_CDN_URL?.trim() || fallback;
  return raw.replace(/\/+$/, "");
}

/** Builds a full CDN URL from a bucket-relative key. */
export function resolveCdnUrl(relativePath: string, baseUrl = getCdnBaseUrl()): string {
  const cleanPath = relativePath.replace(/^\/+/, "");
  return `${baseUrl}/${cleanPath}`;
}

/** Direct download link of a GitHub Release asset (public repositories only). */
export function githubReleaseUrl(repo: string, tag: string, fileName: string): string {
  return `https://github.com/${repo}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(fileName)}`;
}

function hydrateEntry(entry: CdnEntryRaw, baseUrl: string): CdnEntry {
  const platforms: Partial<Record<PlatformId, CdnArtifact>> = {};
  for (const [platformKey, artifact] of Object.entries(entry.platforms) as Array<
    [PlatformId, CdnArtifactRaw | undefined]
  >) {
    if (!artifact) continue;
    platforms[platformKey] = {
      ...artifact,
      url:
        entry.repo && entry.tag
          ? githubReleaseUrl(entry.repo, entry.tag, artifact.fileName)
          : resolveCdnUrl(artifact.path, baseUrl),
    };
  }
  return {
    ...entry,
    platforms,
  };
}

/** Hydrates a raw `apps.json` catalog with full `https://cdn...` download URLs. */
export function hydrateCdnCatalog(catalog: CdnCatalogRaw, baseUrlOverride?: string): CdnCatalog {
  const baseUrl = (baseUrlOverride ?? getCdnBaseUrl(catalog.cdnBaseUrl)).replace(/\/+$/, "");
  return {
    schemaVersion: catalog.schemaVersion,
    cdnBaseUrl: baseUrl,
    updatedAt: catalog.updatedAt,
    manifestUrl: resolveCdnUrl("catalog/apps.json", baseUrl),
    launcher: hydrateEntry(catalog.launcher, baseUrl),
    apps: catalog.apps.map((app) => hydrateEntry(app, baseUrl)),
  };
}

/** Static/build-time CDN catalog backed by `src/data/cdn-catalog.json`. */
export function getCdnCatalog(): CdnCatalog {
  return hydrateCdnCatalog(rawCatalog as CdnCatalogRaw);
}

/** Resolves a CDN catalog entry from an app page route slug (`docs`, `sheets`, `slides`, `pdf`, `desktop`). */
export function getCdnEntryBySlug(slug: string, catalog = getCdnCatalog()): CdnEntry | undefined {
  if (slug === "desktop" || slug === "looma-one") {
    return catalog.launcher;
  }
  const targetId = slug.startsWith("looma-") ? slug : `looma-${slug}`;
  return catalog.apps.find((app) => app.id === targetId);
}

/** Returns the installer artifact for a requested platform, falling back to Windows x64. */
export function getArtifactForPlatform(
  entry: CdnEntry,
  platform: PlatformId
): CdnArtifact | undefined {
  return entry.platforms[platform] ?? entry.platforms["win-x64"];
}

/**
 * Returns all available installer artifacts for the selected OS tab.
 * For Windows, returns both `.exe` (NSIS) and `.msi` (WiX) when present.
 */
export function getArtifactsForOs(entry: CdnEntry, os: OsTabId): CdnArtifact[] {
  if (os === "win-x64") {
    return [entry.platforms["win-x64-exe"], entry.platforms["win-x64"]].filter(
      (artifact): artifact is CdnArtifact => Boolean(artifact)
    );
  }
  if (os === "linux-x64") {
    return [
      entry.platforms["linux-x64-appimage"],
      entry.platforms["linux-x64-deb"],
      entry.platforms["linux-x64-rpm"],
    ].filter((artifact): artifact is CdnArtifact => Boolean(artifact));
  }
  const mac = entry.platforms["mac-universal"];
  return mac ? [mac] : [];
}

/** Portable (no-install) Windows builds, offered separately from the installers. */
export function getPortableArtifacts(entry: CdnEntry): CdnArtifact[] {
  return [entry.platforms["win-x64-portable"], entry.platforms["win-arm64-portable"]].filter(
    (artifact): artifact is CdnArtifact => Boolean(artifact)
  );
}

/** Formats byte sizes into concise human-readable labels (e.g. `24.8 MB`). */
export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";
  const mb = bytes / 1_000_000;
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.round(bytes / 1_000)} KB`;
}

/** Best-effort client OS detection for pre-selecting the installer tab (Windows by default). */
export function detectClientPlatform(): OsTabId {
  if (typeof navigator === "undefined") return "win-x64";
  const os = detectDesktopOs(readNavigatorSignals());
  if (os === "macos") return "mac-universal";
  if (os === "linux") return "linux-x64";
  return "win-x64";
}
