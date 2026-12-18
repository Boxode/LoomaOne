import type { LocalizedPost } from "./posts";

/** schema.org BlogPosting JSON-LD for a post page. */
export function buildPostJsonLd(post: LocalizedPost, siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": post.publishedAt,
    "dateModified": post.updatedAt ?? post.publishedAt,
    "author": { "@type": "Organization", "name": post.author.name.en },
    "publisher": {
      "@type": "Organization",
      "name": "Looma One",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/assets/brand/launcher/looma-one-logo.svg`,
      },
    },
    "mainEntityOfPage": `${siteUrl}/blog/${post.slug}`,
    "image": `${siteUrl}/assets/og/looma-one-social-preview.png`,
  };
}

/** Escapes characters that could terminate an inline JSON-LD script. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
