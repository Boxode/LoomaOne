/**
 * Pure logic behind `scripts/update-catalog.ts`: turns a GitHub Release into the download
 * catalog entry. Kept free of file and network access (fetch is injected) so it is unit tested.
 *
 * Only erasable TypeScript syntax is used here so Node can run it directly.
 */

export const APP_IDS = ["looma-one", "looma-docs", "looma-sheets", "looma-slides", "looma-pdf"];

export type PlatformKey =
  | "win-x64"
  | "win-x64-exe"
  | "win-x64-portable"
  | "win-arm64-portable"
  | "mac-universal"
  | "linux-x64-appimage"
  | "linux-x64-deb"
  | "linux-x64-rpm";

export interface ReleaseAsset {
  name: string;
  size: number;
  /** `sha256:<hex>` as reported by GitHub for release assets, when available. */
  digest?: string | null;
  browser_download_url?: string;
}

export interface DispatchPayload {
  app: string;
  version: string;
  repo: string;
  tag?: string;
}

interface CatalogArtifact {
  path: string;
  fileName: string;
  installerType: string;
  sizeBytes: number;
  sha256: string;
  requirements: string;
}

interface CatalogEntry {
  id: string;
  version: string;
  status: string;
  repo?: string;
  tag?: string;
  platforms: Record<string, CatalogArtifact | undefined>;
  [key: string]: unknown;
}

export interface Catalog {
  updatedAt: string;
  launcher: CatalogEntry;
  apps: CatalogEntry[];
  [key: string]: unknown;
}

const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const REPO = /^[A-Za-z0-9_.-]{1,39}\/[A-Za-z0-9_.-]{1,100}$/;
const TAG = /^[A-Za-z0-9._-]{1,64}$/;

const DEFAULT_REQUIREMENTS: Record<PlatformKey, string> = {
  "win-x64": "Windows 10 / 11 (64-bit)",
  "win-x64-exe": "Windows 10 / 11 (64-bit)",
  "win-x64-portable": "Windows 10 / 11 (64-bit, Intel/AMD)",
  "win-arm64-portable": "Windows 11 on ARM64 (Snapdragon / Surface)",
  "mac-universal": "macOS 13.3+ (Apple Silicon & Intel)",
  "linux-x64-appimage": "Any 64-bit Linux with glibc 2.35+",
  "linux-x64-deb": "Ubuntu 22.04+ / Debian 12+ / Linux Mint 21+",
  "linux-x64-rpm": "Fedora 38+ / openSUSE Leap 15.5+",
};

const INSTALLER_TYPE: Record<PlatformKey, string> = {
  "win-x64": ".msi",
  "win-x64-exe": ".exe",
  "win-x64-portable": "Portable x64",
  "win-arm64-portable": "Portable ARM64",
  "mac-universal": ".dmg",
  "linux-x64-appimage": ".AppImage",
  "linux-x64-deb": ".deb",
  "linux-x64-rpm": ".rpm",
};

export function compareVersions(a: string, b: string): number {
  const parse = (v: string) => v.split("-")[0].split(".").map(Number);
  const [pa, pb] = [parse(a), parse(b)];
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] !== pb[i]) return pa[i] > pb[i] ? 1 : -1;
  }
  // 1.0.0 > 1.0.0-beta
  const [preA, preB] = [a.includes("-"), b.includes("-")];
  return preA === preB ? 0 : preA ? -1 : 1;
}

/** Maps a release file name to a platform slot, or null for files that are not installers. */
export function detectPlatform(fileName: string): PlatformKey | null {
  const name = fileName.toLowerCase();
  if (/\.(sig|blockmap|json|txt|sha256|yml|yaml|asc)$/.test(name) || name.endsWith(".tar.gz")) {
    return null;
  }
  // Portable builds: only the Windows .zip has a slot on the site. The Linux AppImage and macOS
  // .zip portables must not be mistaken for the regular installers.
  if (name.includes("portable")) {
    const windows = name.endsWith(".zip") && !/(linux|macos|darwin|mac)/.test(name);
    if (!windows) return null;
    return /arm64|aarch64/.test(name) ? "win-arm64-portable" : "win-x64-portable";
  }
  if (name.endsWith(".msi")) return "win-x64";
  if (name.endsWith(".exe")) return /arm64|aarch64/.test(name) ? null : "win-x64-exe";
  if (name.endsWith(".dmg")) return "mac-universal";
  if (name.endsWith(".appimage")) return "linux-x64-appimage";
  if (name.endsWith(".deb")) return "linux-x64-deb";
  if (name.endsWith(".rpm")) return "linux-x64-rpm";
  return null;
}

const MSI_LOCALE = /[_.]([a-z]{2,3}-[a-z]{2,4})\.msi$/i;

/**
 * Between two files for the same slot, returns the name of the one to keep when they are the
 * same installer in different languages (only .msi files carry a locale), preferring en-US.
 * Returns null when the two are not locale variants of each other, or neither is en-US.
 */
export function preferLocaleVariant(a: string, b: string): string | null {
  const [la, lb] = [MSI_LOCALE.exec(a)?.[1], MSI_LOCALE.exec(b)?.[1]];
  if (!la || !lb || la.toLowerCase() === lb.toLowerCase()) return null;
  if (la.toLowerCase() === "en-us") return a;
  if (lb.toLowerCase() === "en-us") return b;
  return null;
}

/** Validates the dispatch payload. Throws with a precise message so the workflow log is useful. */
export function parsePayload(raw: unknown, allowedOwners: string[]): Required<DispatchPayload> {
  if (!raw || typeof raw !== "object") throw new Error("Payload must be a JSON object.");
  const { app, version, repo, tag } = raw as Record<string, unknown>;

  if (typeof app !== "string" || !APP_IDS.includes(app)) {
    throw new Error(`Unknown app "${String(app)}". Expected one of: ${APP_IDS.join(", ")}.`);
  }
  if (typeof version !== "string" || !SEMVER.test(version)) {
    throw new Error(`Invalid version "${String(version)}". Use semver such as 0.2.0.`);
  }
  if (typeof repo !== "string" || !REPO.test(repo)) {
    throw new Error(`Invalid repo "${String(repo)}". Use owner/name.`);
  }
  const owner = repo.split("/")[0].toLowerCase();
  if (!allowedOwners.map((o) => o.toLowerCase()).includes(owner)) {
    throw new Error(`Repository owner "${owner}" is not allowed.`);
  }
  const resolvedTag = tag === undefined || tag === "" ? `v${version}` : tag;
  if (typeof resolvedTag !== "string" || !TAG.test(resolvedTag)) {
    throw new Error(`Invalid tag "${String(resolvedTag)}".`);
  }
  return { app, version, repo, tag: resolvedTag };
}

function findEntry(catalog: Catalog, app: string): CatalogEntry {
  if (app === "looma-one") return catalog.launcher;
  const entry = catalog.apps.find((candidate) => candidate.id === app);
  if (!entry) throw new Error(`Catalog has no entry for ${app}.`);
  return entry;
}

/** sha256 of a release asset: GitHub's own digest when present, else hash the download. */
export async function resolveSha256(
  asset: ReleaseAsset,
  hashDownload: (url: string) => Promise<string>
): Promise<string> {
  const match = /^sha256:([0-9a-f]{64})$/i.exec(asset.digest ?? "");
  if (match) return match[1].toLowerCase();
  if (!asset.browser_download_url) throw new Error(`No digest or URL for ${asset.name}.`);
  return hashDownload(asset.browser_download_url);
}

export interface ApplyOptions {
  catalog: Catalog;
  payload: Required<DispatchPayload>;
  assets: ReleaseAsset[];
  hashDownload: (url: string) => Promise<string>;
  now?: Date;
}

/** Returns a new catalog with the entry switched to the given GitHub release. */
export async function applyRelease(options: ApplyOptions): Promise<Catalog> {
  const { payload, assets, hashDownload } = options;
  const catalog = structuredClone(options.catalog);
  const entry = findEntry(catalog, payload.app);

  // Each app is bound to one repository: a release from any other repo is never accepted.
  if (entry.repo && entry.repo.toLowerCase() !== payload.repo.toLowerCase()) {
    throw new Error(`${payload.app} is bound to ${entry.repo}, not ${payload.repo}.`);
  }

  if (compareVersions(payload.version, entry.version) < 0 && entry.tag) {
    throw new Error(
      `Refusing to downgrade ${payload.app} from ${entry.version} to ${payload.version}.`
    );
  }

  // Pick one file per platform slot first, so a discarded duplicate is never downloaded to be hashed.
  const chosen = new Map<PlatformKey, ReleaseAsset>();
  for (const asset of assets) {
    if (!Number.isInteger(asset.size) || asset.size <= 0) continue;
    const key = detectPlatform(asset.name);
    if (!key) continue;
    const existing = chosen.get(key);
    if (!existing) {
      chosen.set(key, asset);
      continue;
    }
    // Tauri builds one .msi per WiX language (e.g. _en-US.msi and _es-ES.msi). The site has a
    // single .msi slot, so the English one wins; any other ambiguity is still an error.
    const preferred = preferLocaleVariant(existing.name, asset.name);
    if (!preferred) {
      throw new Error(`Two release files map to ${key}: ${existing.name}, ${asset.name}.`);
    }
    if (preferred === asset.name) chosen.set(key, asset);
  }

  const platforms: Record<string, CatalogArtifact> = {};
  for (const [key, asset] of chosen) {
    platforms[key] = {
      path: `releases/${payload.app}/${payload.tag}/${asset.name}`,
      fileName: asset.name,
      installerType: INSTALLER_TYPE[key],
      sizeBytes: asset.size,
      sha256: await resolveSha256(asset, hashDownload),
      requirements: entry.platforms[key]?.requirements ?? DEFAULT_REQUIREMENTS[key],
    };
  }

  if (Object.keys(platforms).length === 0) {
    throw new Error(`Release ${payload.tag} of ${payload.repo} has no recognisable installers.`);
  }

  entry.version = payload.version;
  entry.status = "available";
  entry.repo = payload.repo;
  entry.tag = payload.tag;
  entry.platforms = platforms;
  catalog.updatedAt = (options.now ?? new Date()).toISOString().replace(/\.\d{3}Z$/, "Z");
  return catalog;
}
