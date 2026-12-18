import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BlogPage from "@/app/blog/page";
import PostPage from "@/app/blog/[slug]/page";
import { GET as getRss } from "@/app/blog/rss.xml/route";
import { LocaleProvider } from "@/shared/layout";
import {
  buildPostJsonLd,
  estimateReadingMinutes,
  getAllPosts,
  getPostBySlug,
  getPostSlugs,
  serializeJsonLd,
} from "@/features/newsroom";

describe("newsroom content", () => {
  it("has unique slugs and bilingual translations for every post", () => {
    const slugs = getPostSlugs();
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const locale of ["en", "es-MX"] as const) {
      for (const post of getAllPosts(locale)) {
        expect(post.title.length).toBeGreaterThan(5);
        expect(post.body.length).toBeGreaterThan(2);
      }
    }
  });

  it("sorts posts newest first", () => {
    const dates = getAllPosts("en").map((p) => p.publishedAt);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("returns undefined for unknown slugs and estimates reading time", () => {
    expect(getPostBySlug("nope", "en")).toBeUndefined();
    const post = getAllPosts("en")[0];
    expect(estimateReadingMinutes(post.body)).toBeGreaterThanOrEqual(1);
  });

  it("escapes < in serialized JSON-LD", () => {
    const post = getAllPosts("en")[0];
    const json = serializeJsonLd(buildPostJsonLd(post, "https://example.com"));
    expect(json).not.toContain("<");
    expect(JSON.parse(json)["@type"]).toBe("BlogPosting");
  });
});

describe("newsroom pages", () => {
  it("renders the index in English and Spanish", () => {
    const { unmount } = render(<BlogPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /News from the Looma core/i
    );
    unmount();
    render(
      <LocaleProvider initialLocale="es-MX">
        <BlogPage />
      </LocaleProvider>
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Noticias/i);
  });

  it("renders a post article", async () => {
    const [slug] = getPostSlugs();
    const ui = await PostPage({ params: Promise.resolve({ slug }) });
    render(ui);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("serves a valid RSS feed", async () => {
    const res = getRss();
    const xml = await res.text();
    expect(res.headers.get("content-type")).toContain("application/rss+xml");
    expect(xml).toContain("<rss");
    expect(xml.match(/<item>/g)?.length).toBe(getPostSlugs().length);
  });
});
