import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PUBLIC_ASSETS, PUBLIC_ASSET_PATHS } from "@/shared/lib/assets";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

function collectPaths(obj: Record<string, unknown>): string[] {
  const result: string[] = [];
  for (const value of Object.values(obj)) {
    if (typeof value === "string") {
      result.push(value);
    } else if (value && typeof value === "object") {
      result.push(...collectPaths(value as Record<string, unknown>));
    }
  }
  return result;
}

describe("Public asset catalog & structure", () => {
  it("has no loose uncategorized files at the root of public/", () => {
    const rootEntries = fs.readdirSync(PUBLIC_DIR, { withFileTypes: true });
    const looseFiles = rootEntries.filter((entry) => entry.isFile()).map((entry) => entry.name);
    expect(looseFiles).toEqual([]);
  });

  it("every declared asset path in PUBLIC_ASSET_PATHS exists on disk and is non-empty", () => {
    const assetPaths = collectPaths(PUBLIC_ASSET_PATHS);
    expect(assetPaths.length).toBeGreaterThan(0);

    for (const relPath of assetPaths) {
      expect(relPath.startsWith("/")).toBe(true);
      const diskPath = path.join(PUBLIC_DIR, relPath.replace(/^\/+/, ""));
      expect(fs.existsSync(diskPath), `Missing public asset on disk: ${relPath}`).toBe(true);
      const stats = fs.statSync(diskPath);
      expect(stats.size, `Public asset is empty: ${relPath}`).toBeGreaterThan(0);
    }
  });

  it("versioned brand assets include cache-busting query string and categorized path", () => {
    expect(PUBLIC_ASSETS.brand.launcher.loomaOneLogo).toMatch(
      /^\/assets\/brand\/launcher\/looma-one-logo\.svg\?v=/
    );
    expect(PUBLIC_ASSETS.brand.apps.docs).toMatch(
      /^\/assets\/brand\/apps\/looma-docs-logo\.svg\?v=/
    );
    expect(PUBLIC_ASSETS.brand.apps.sheets).toMatch(
      /^\/assets\/brand\/apps\/looma-sheets-logo\.svg\?v=/
    );
    expect(PUBLIC_ASSETS.brand.apps.slides).toMatch(
      /^\/assets\/brand\/apps\/looma-slides-logo\.svg\?v=/
    );
    expect(PUBLIC_ASSETS.brand.apps.pdf).toMatch(/^\/assets\/brand\/apps\/looma-pdf-logo\.svg\?v=/);
    expect(PUBLIC_ASSETS.brand.apps.argusZero).toMatch(
      /^\/assets\/brand\/apps\/argus-zero-logo\.svg\?v=/
    );
  });

  it("public/cdn/catalog/apps.json is valid JSON with launcher and apps entries", () => {
    const catalogPath = path.join(PUBLIC_DIR, "cdn", "catalog", "apps.json");
    const parsed = JSON.parse(fs.readFileSync(catalogPath, "utf8")) as {
      schemaVersion: number;
      launcher: { id: string; platforms: Record<string, unknown> };
      apps: Array<{ id: string }>;
    };
    expect(parsed.schemaVersion).toBe(1);
    expect(parsed.launcher.id).toBe("looma-one");
    expect(Object.keys(parsed.launcher.platforms)).toContain("win-x64");
    expect(parsed.apps.map((a) => a.id)).toEqual([
      "looma-docs",
      "looma-sheets",
      "looma-slides",
      "looma-pdf",
    ]);
  });
});
