import type { MetadataRoute } from "next";
import { PUBLIC_ASSETS } from "@/shared/lib/assets";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Looma One — Open-Source Local-First Productivity Suite",
    short_name: "Looma One",
    description:
      "Docs, Sheets, Slides, and PDF orchestrated from a single live memory — built by Boxode.",
    start_url: "/",
    display: "standalone",
    background_color: "#05060A",
    theme_color: "#05060A",
    icons: [
      { src: PUBLIC_ASSETS.favicon.pwa192, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: PUBLIC_ASSETS.favicon.pwa512, sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: PUBLIC_ASSETS.favicon.pwaMaskable512,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
