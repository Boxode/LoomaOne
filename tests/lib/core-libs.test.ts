import { describe, expect, it } from "vitest";
import {
  formatFileSize,
  getArtifactForPlatform,
  getArtifactsForOs,
  getCdnBaseUrl,
  getCdnCatalog,
  getCdnEntryBySlug,
  resolveCdnUrl,
} from "@/features/desktop-distribution/lib/cdn";
import { cn } from "@/shared/lib/utils";
import {
  synthesizeHeroUniverse,
  validateAndNormalizeWeave,
} from "@/features/landing/lib/weave-synthesizer";
import { getSiteContent } from "@/features/landing/content";
import { APP_ORDER, getAppPage, getSiblingApps } from "@/features/suite-apps/content/apps";
import { formatYield, getPlanBadgeStyle } from "@/features/pricing/components/pricing.helpers";

describe("Core utilities & domain libraries", () => {
  it("cn merges truthy class names and ignores falsy values", () => {
    expect(cn("px-4", false && "hidden", undefined, null, "text-sm")).toBe("px-4 text-sm");
  });

  it("CDN helpers resolve URLs, hydrate catalog, and format sizes", () => {
    expect(getCdnBaseUrl("https://cdn.example.com///")).toMatch(/^https?:\/\//);
    expect(resolveCdnUrl("/releases/app.msi", "https://cdn.getlooma.one")).toBe(
      "https://cdn.getlooma.one/releases/app.msi"
    );

    const catalog = getCdnCatalog();
    expect(catalog.launcher.id).toBe("looma-one");
    expect(catalog.manifestUrl).toMatch(/\/catalog\/apps\.json$/);
    expect(catalog.apps.length).toBeGreaterThanOrEqual(3);

    const winArtifact = getArtifactForPlatform(catalog.launcher, "win-x64");
    expect(winArtifact?.installerType).toBe(".msi");
    // The file name comes from the catalog (the release automation rewrites it), so only its shape is checked.
    expect(winArtifact?.url).toMatch(/^https:\/\/.+\.msi$/);

    const winExeArtifact = getArtifactForPlatform(catalog.launcher, "win-x64-exe");
    expect(winExeArtifact?.installerType).toBe(".exe");
    expect(winExeArtifact?.url).toMatch(/^https:\/\/.+\.exe$/);

    const winArtifacts = getArtifactsForOs(catalog.launcher, "win-x64");
    expect(winArtifacts.map((a) => a.installerType)).toEqual([".exe", ".msi"]);

    for (const slug of ["docs", "desktop"]) {
      const entry = getCdnEntryBySlug(slug, catalog);
      expect(entry?.status).toBe("available");
      const installers = getArtifactsForOs(entry!, "win-x64");
      expect(installers.map((a) => a.installerType)).toEqual([".exe", ".msi"]);
    }

    for (const slug of ["sheets", "slides", "pdf"]) {
      const entry = getCdnEntryBySlug(slug, catalog);
      expect(entry?.status).toBe("coming_soon");
    }

    expect(formatFileSize(24_800_000)).toBe("24.8 MB");
    expect(formatFileSize(512_000)).toBe("512 KB");
    expect(formatFileSize(0)).toBe("—");
  });

  it("content registry returns complete localized content and all 5 app pages", () => {
    const es = getSiteContent("es-MX");
    const en = getSiteContent("en");
    expect(es.meta.title).toContain("Looma One");
    expect(en.meta.title).toContain("Looma One");
    expect(es.nav.apps.items.length).toBeGreaterThan(0);

    expect(APP_ORDER).toEqual(["docs", "sheets", "slides", "pdf", "desktop"]);
    for (const slug of APP_ORDER) {
      const page = getAppPage(slug);
      expect(page).toBeDefined();
      expect(page?.slug).toBe(slug);
      expect(getSiblingApps(slug)).toHaveLength(APP_ORDER.length - 1);
    }
    expect(getAppPage("non-existent-app")).toBeNull();
  });

  it("weave synthesizer produces coherent 3-app universes and normalizes external payloads", () => {
    const synthesized = synthesizeHeroUniverse("Plan financiero para cafetería en CDMX", "es-MX");
    expect(synthesized.docs.fileName).toMatch(/\.ldoc$/);
    expect(synthesized.docs.lines.length).toBeGreaterThanOrEqual(3);
    expect(synthesized.sheets.fileName).toMatch(/\.lsht$/);
    expect(synthesized.sheets.rows.length).toBeGreaterThanOrEqual(3);
    expect(synthesized.slides.fileName).toMatch(/\.lsld$/);
    expect(synthesized.slides.cards.length).toBe(3);

    const normalized = validateAndNormalizeWeave(
      {
        docs: { fileName: "Demo.ldoc", heading: "Demo", lines: ["Linea 1"] },
        sheets: {
          fileName: "Demo.lsht",
          columns: ["A", "B", "C"],
          rows: [["R1", "10", "+5%"]],
          formulaNote: "=SUM(B1:B1)",
          chartBars: [{ label: "Q1", value: 999 }],
        },
        slides: {
          fileName: "Demo.lsld",
          deckTitle: "Demo Deck",
          cards: [{ title: "Slide 1", caption: "Caption 1" }],
        },
      },
      "Demo prompt",
      "es-MX"
    );
    expect(normalized.docs.fileName).toBe("Demo.ldoc");
    expect(normalized.sheets.chartBars.every((b) => b.value >= 12 && b.value <= 100)).toBe(true);
  });

  it("pricing helpers format credit yields and badge styles accurately", () => {
    expect(formatYield(3900, 0, "acción IA", "en")).toBe("Unlimited · $0");
    expect(formatYield(3900, 0, "acción IA", "es-MX")).toBe("Ilimitado · $0");
    expect(formatYield(1000, 10, "imagen", "en")).toContain("100");
    expect(formatYield(3900, 30, "segundo", "en")).toContain("video");
    expect(getPlanBadgeStyle("emerald")).toContain("#6EE7B7");
    expect(getPlanBadgeStyle("cyan")).toContain("#67E8F9");
    expect(getPlanBadgeStyle()).toContain("(--ai-star)");
  });
});
