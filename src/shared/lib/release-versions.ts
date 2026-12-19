import catalog from "@/features/desktop-distribution/data/cdn-catalog.json";

/**
 * Release versions come from the download catalog, which the release automation rewrites
 * (`scripts/update-catalog.mts`). Marketing copy builds its "v0.x.y" labels from these constants
 * so a new release never leaves stale version text behind.
 */
export const LAUNCHER_VERSION: string = catalog.launcher.version;

export function getAppVersion(appId: string): string {
  return catalog.apps.find((app) => app.id === appId)?.version ?? LAUNCHER_VERSION;
}

export const DOCS_VERSION = getAppVersion("looma-docs");
