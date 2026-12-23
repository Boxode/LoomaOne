import { describe, expect, it, vi } from "vitest";
import rawCatalog from "@/features/desktop-distribution/data/cdn-catalog.json";
import {
  applyRelease,
  compareVersions,
  detectPlatform,
  parsePayload,
  preferLocaleVariant,
  type Catalog,
} from "../../scripts/catalog-update.mts";
import { hydrateCdnCatalog, type CdnCatalogRaw } from "@/features/desktop-distribution/lib/cdn";

const OWNERS = ["Boxode"];
const HASH = "a".repeat(64);
const liveCatalog = rawCatalog as unknown as Catalog;
/**
 * Fixed fixture. The real catalog changes with every release, and the update workflow runs this suite *after*
 * rewriting it, so assertions must never depend on its version numbers or on which apps are already published.
 */
const catalog: Catalog = (() => {
  const copy = structuredClone(liveCatalog);
  const pin = (id: string, patch: Record<string, unknown>) => {
    const app = copy.apps.find((a) => a.id === id);
    if (!app) throw new Error(`fixture: missing app ${id}`);
    Object.assign(app, patch);
  };
  pin("looma-docs", {
    version: "0.1.0",
    status: "available",
    repo: "Boxode/looma-docs",
    tag: "v0.1.0",
  });
  pin("looma-sheets", { version: "0.1.0", status: "coming_soon", repo: "Boxode/looma-sheets" });
  delete (copy.apps.find((a) => a.id === "looma-sheets") as Record<string, unknown>).tag;
  return copy;
})();
const asset = (name: string, size = 1_000_000, digest: string | null = `sha256:${HASH}`) => ({
  name,
  size,
  digest,
});

describe("detectPlatform", () => {
  it("recognises every installer Tauri produces and ignores everything else", () => {
    expect(detectPlatform("Looma Docs_0.2.0_x64_en-US.msi")).toBe("win-x64");
    expect(detectPlatform("Looma Docs_0.2.0_x64-setup.exe")).toBe("win-x64-exe");
    expect(detectPlatform("Looma-Docs-Portable-0.2.0-x64.zip")).toBe("win-x64-portable");
    expect(detectPlatform("Looma-Docs-Portable-0.2.0-ARM64.zip")).toBe("win-arm64-portable");
    expect(detectPlatform("Looma Docs_0.2.0_universal.dmg")).toBe("mac-universal");
    expect(detectPlatform("looma-docs_0.2.0_amd64.AppImage")).toBe("linux-x64-appimage");
    expect(detectPlatform("looma-docs_0.2.0_amd64.deb")).toBe("linux-x64-deb");
    expect(detectPlatform("looma-docs-0.2.0-1.x86_64.rpm")).toBe("linux-x64-rpm");
    // Names produced by looma-docs' release workflow.
    expect(detectPlatform("Looma.Docs_0.1.0_x64-setup.exe")).toBe("win-x64-exe");
    expect(detectPlatform("Looma-Docs-portable-0.1.0-windows-x64.zip")).toBe("win-x64-portable");
    expect(detectPlatform("Looma-Docs-portable-0.1.0-linux-x86_64.AppImage")).toBeNull();
    expect(detectPlatform("Looma-Docs-portable-0.1.0-macos-aarch64.zip")).toBeNull();
    expect(detectPlatform("Looma.Docs.app.tar.gz")).toBeNull();
    for (const ignored of [
      "latest.json",
      "app.msi.sig",
      "SHA256SUMS.txt",
      "source.zip",
      "x.tar.gz",
    ]) {
      expect(detectPlatform(ignored)).toBeNull();
    }
  });
});

describe("parsePayload", () => {
  const ok = { app: "looma-docs", version: "0.2.0", repo: "Boxode/looma-docs" };

  it("accepts a valid payload and defaults the tag to v<version>", () => {
    expect(parsePayload(ok, OWNERS)).toEqual({ ...ok, tag: "v0.2.0" });
  });

  it("rejects unknown apps, bad versions, foreign owners and odd tags", () => {
    expect(() => parsePayload({ ...ok, app: "evil" }, OWNERS)).toThrow(/Unknown app/);
    expect(() => parsePayload({ ...ok, version: "latest" }, OWNERS)).toThrow(/Invalid version/);
    expect(() => parsePayload({ ...ok, version: "1.0" }, OWNERS)).toThrow(/Invalid version/);
    expect(() => parsePayload({ ...ok, repo: "Attacker/LoomaDocs" }, OWNERS)).toThrow(
      /not allowed/
    );
    expect(() => parsePayload({ ...ok, repo: "Boxode/../x" }, OWNERS)).toThrow(/Invalid repo/);
    expect(() => parsePayload({ ...ok, tag: "v1/../../x" }, OWNERS)).toThrow(/Invalid tag/);
    expect(() => parsePayload(null, OWNERS)).toThrow();
  });
});

describe("compareVersions", () => {
  it("orders semver including pre-releases", () => {
    expect(compareVersions("0.2.0", "0.1.9")).toBe(1);
    expect(compareVersions("0.10.0", "0.9.0")).toBe(1);
    expect(compareVersions("1.0.0", "1.0.0-beta.1")).toBe(1);
    expect(compareVersions("0.1.0", "0.1.0")).toBe(0);
  });
});

describe("applyRelease", () => {
  const payload = parsePayload(
    { app: "looma-docs", version: "0.2.0", repo: "Boxode/looma-docs" },
    OWNERS
  );
  const hashDownload = vi.fn(async () => "b".repeat(64));
  const now = new Date("2027-01-05T10:00:00.456Z");

  it("rebuilds the entry from the release and keeps the app\u0027s other fields", async () => {
    const next = await applyRelease({
      catalog,
      payload,
      hashDownload,
      now,
      assets: [
        asset("Looma Docs_0.2.0_x64_en-US.msi", 31_000_000),
        asset("looma-docs_0.2.0_amd64.deb", 29_000_000),
        asset("latest.json", 400),
      ],
    });
    const docs = next.apps.find((a) => a.id === "looma-docs")!;
    expect(docs).toMatchObject({
      version: "0.2.0",
      status: "available",
      repo: "Boxode/looma-docs",
      tag: "v0.2.0",
    });
    expect(Object.keys(docs.platforms).sort()).toEqual(["linux-x64-deb", "win-x64"]);
    expect(docs.platforms["win-x64"]).toMatchObject({
      fileName: "Looma Docs_0.2.0_x64_en-US.msi",
      sizeBytes: 31_000_000,
      sha256: HASH,
      requirements: "Windows 10 / 11 (64-bit)",
    });
    expect(docs.tagline ?? docs.id).toBeDefined();
    expect(next.updatedAt).toBe("2027-01-05T10:00:00Z");
    expect(hashDownload).not.toHaveBeenCalled();
    // The input catalog is never mutated.
    expect(catalog.apps.find((a) => a.id === "looma-docs")!.version).toBe("0.1.0");
  });

  it("only accepts a release from the repository bound to that app", async () => {
    const foreign = parsePayload(
      { app: "looma-docs", version: "0.2.0", repo: "Boxode/looma-sheets" },
      OWNERS
    );
    await expect(
      applyRelease({ catalog, payload: foreign, hashDownload, assets: [asset("a.msi")] })
    ).rejects.toThrow(/bound to Boxode\/looma-docs/);
  });

  it("promotes a coming-soon app to available and hashes files GitHub has no digest for", async () => {
    const next = await applyRelease({
      catalog,
      hashDownload,
      now,
      payload: parsePayload(
        { app: "looma-sheets", version: "0.1.0", repo: "Boxode/looma-sheets" },
        OWNERS
      ),
      assets: [
        {
          ...asset("Looma-Sheets-0.1.0.dmg", 20_000_000, null),
          browser_download_url: "https://x/y.dmg",
        },
      ],
    });
    const sheets = next.apps.find((a) => a.id === "looma-sheets")!;
    expect(sheets.status).toBe("available");
    expect(sheets.platforms["mac-universal"]!.sha256).toBe("b".repeat(64));
    expect(hashDownload).toHaveBeenCalledWith("https://x/y.dmg");
  });

  it("refuses downgrades once a repo is attached, empty releases and ambiguous files", async () => {
    const first = await applyRelease({ catalog, payload, hashDownload, assets: [asset("a.msi")] });
    await expect(
      applyRelease({
        catalog: first,
        hashDownload,
        payload: { ...payload, version: "0.1.5", tag: "v0.1.5" },
        assets: [asset("a.msi")],
      })
    ).rejects.toThrow(/downgrade/);
    await expect(
      applyRelease({ catalog, payload, hashDownload, assets: [asset("notes.txt")] })
    ).rejects.toThrow(/no recognisable installers/);
    await expect(
      applyRelease({ catalog, payload, hashDownload, assets: [asset("a.msi"), asset("b.msi")] })
    ).rejects.toThrow(/Two release files/);
  });

  it("keeps the en-US .msi when Tauri builds one .msi per language", async () => {
    for (const names of [
      ["Looma.Docs_0.2.0_x64_es-ES.msi", "Looma.Docs_0.2.0_x64_en-US.msi"],
      ["Looma.Docs_0.2.0_x64_en-US.msi", "Looma.Docs_0.2.0_x64_es-ES.msi"],
    ]) {
      const next = await applyRelease({
        catalog,
        payload,
        hashDownload,
        assets: names.map((n) => asset(n)),
      });
      const docs = next.apps.find((a) => a.id === "looma-docs")!;
      expect(docs.platforms["win-x64"]!.fileName).toBe("Looma.Docs_0.2.0_x64_en-US.msi");
    }
  });

  it("only treats .msi files that differ by locale as variants", () => {
    expect(preferLocaleVariant("a_es-ES.msi", "a_en-US.msi")).toBe("a_en-US.msi");
    expect(preferLocaleVariant("a_es-ES.msi", "a_fr-FR.msi")).toBeNull();
    expect(preferLocaleVariant("a_en-US.msi", "a_en-US.msi")).toBeNull();
    expect(preferLocaleVariant("a.msi", "b.msi")).toBeNull();
    expect(preferLocaleVariant("a_en-US.exe", "a_es-ES.exe")).toBeNull();
  });

  it("produces direct GitHub Release download links", async () => {
    const next = await applyRelease({
      catalog,
      payload,
      hashDownload,
      assets: [asset("Looma Docs_0.2.0_x64_en-US.msi")],
    });
    const hydrated = hydrateCdnCatalog(next as unknown as CdnCatalogRaw);
    expect(hydrated.apps.find((a) => a.id === "looma-docs")!.platforms["win-x64"]!.url).toBe(
      "https://github.com/Boxode/looma-docs/releases/download/v0.2.0/Looma%20Docs_0.2.0_x64_en-US.msi"
    );
    // The launcher's own entry may or may not have a repo depending on the catalog at the time (it gets one with its
    // first release), so both cases are built explicitly instead of relying on the real data.
    const launcher = next.launcher as unknown as Record<string, unknown>;
    const withoutRepo = { ...next, launcher: { ...launcher, repo: undefined, tag: undefined } };
    expect(
      hydrateCdnCatalog(withoutRepo as unknown as CdnCatalogRaw).launcher.platforms["win-x64"]!.url
    ).toContain("cdn.getlooma.one");
    const withRepo = {
      ...next,
      launcher: { ...launcher, repo: "Boxode/looma-one", tag: "v0.1.0" },
    };
    expect(
      hydrateCdnCatalog(withRepo as unknown as CdnCatalogRaw).launcher.platforms["win-x64"]!.url
    ).toMatch(/^https:\/\/github\.com\/Boxode\/looma-one\/releases\/download\/v0\.1\.0\//);
  });
});

describe("version labels", () => {
  it("come from the catalog, never a hard-coded string", async () => {
    const { LAUNCHER_VERSION, DOCS_VERSION } = await import("@/shared/lib/release-versions");
    expect(LAUNCHER_VERSION).toBe(liveCatalog.launcher.version);
    expect(DOCS_VERSION).toBe(liveCatalog.apps.find((a) => a.id === "looma-docs")!.version);
  });
});
