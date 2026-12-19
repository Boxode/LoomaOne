/**
 * Updates the download catalog from a GitHub Release.
 *
 *   RELEASE_PAYLOAD='{"app":"looma-docs","version":"0.2.0","repo":"Owner/LoomaDocs"}' \
 *     node scripts/update-catalog.mts
 *
 * The payload only names the release. File names, sizes and sha256 are read from GitHub itself,
 * so a dispatch cannot invent files. Both catalog copies are rewritten identically.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { applyRelease, parsePayload, type Catalog, type ReleaseAsset } from "./catalog-update.mts";

const CATALOG_FILES = [
  "src/features/desktop-distribution/data/cdn-catalog.json",
  "public/cdn/catalog/apps.json",
];

async function githubJson<T>(url: string): Promise<T> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(url, {
    headers: {
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${url}`);
  return (await response.json()) as T;
}

async function hashDownload(url: string): Promise<string> {
  const response = await fetch(url, { redirect: "follow" });
  if (!response.ok || !response.body) throw new Error(`Download failed (${response.status}).`);
  const hash = createHash("sha256");
  for await (const chunk of response.body as unknown as AsyncIterable<Uint8Array>) {
    hash.update(chunk);
  }
  return hash.digest("hex");
}

async function main() {
  const owners = (process.env.ALLOWED_REPO_OWNERS ?? "Boxode").split(",").map((o) => o.trim());
  const payload = parsePayload(JSON.parse(process.env.RELEASE_PAYLOAD ?? "null"), owners);

  const release = await githubJson<{
    draft?: boolean;
    prerelease?: boolean;
    assets: ReleaseAsset[];
  }>(
    `https://api.github.com/repos/${payload.repo}/releases/tags/${encodeURIComponent(payload.tag)}`
  );
  if (release.draft) throw new Error("The release is still a draft; publish it first.");
  if (release.prerelease) throw new Error("Pre-releases are not published to the site.");

  const current = JSON.parse(readFileSync(CATALOG_FILES[0], "utf8")) as Catalog;
  const next = await applyRelease({
    catalog: current,
    payload,
    assets: release.assets,
    hashDownload,
  });

  const output = `${JSON.stringify(next, null, 2)}\n`;
  for (const file of CATALOG_FILES) writeFileSync(file, output);
  console.log(
    `Catalog updated: ${payload.app} ${payload.version} (${payload.repo}@${payload.tag}).`
  );
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
