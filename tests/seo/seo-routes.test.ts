import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { APP_ORDER } from "@/features/suite-apps/content/apps";

describe("SEO routes (robots & sitemap)", () => {
  it("robots.ts allows indexing and points to sitemap.xml", () => {
    const result = robots();
    expect(result.sitemap).toMatch(/\/sitemap\.xml$/);
    expect(result.rules).toBeDefined();
  });

  it("sitemap.ts includes home, all app routes, pricing, FAQ, contact, privacy, and terms", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls.length).toBeGreaterThanOrEqual(11);
    for (const slug of APP_ORDER) {
      expect(urls.some((u) => u.endsWith(`/apps/${slug}`))).toBe(true);
    }
    expect(urls.some((u) => u.endsWith("/pricing"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/faq"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/contact"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/privacy"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/terms"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/blog"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/press-kit"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/shared-memory"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/apps/argus-zero"))).toBe(true);
    expect(urls.filter((u) => u.includes("/blog/")).length).toBeGreaterThanOrEqual(5);
  });
});
