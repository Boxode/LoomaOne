import type { SiteContent } from "../types";
import { nav } from "./nav";
import { hero } from "./hero";
import { journey } from "./journey";
import { sharedContext } from "./sharedContext";
import { collaboration } from "./collaboration";
import { desktop } from "./desktop";
import { compatibility } from "./compatibility";
import { pricing } from "./pricing";
import { faqFinalCta } from "./faqFinalCta";
import { footer } from "./footer";
import { LAUNCHER_VERSION } from "@/shared/lib/release-versions";

export const enContent: SiteContent = {
  locale: "en",
  meta: {
    title: "Looma One — The open-source AI office suite with one shared memory",
    description:
      "Looma One brings together Looma Docs, Looma Sheets, and Looma Slides around one shared AI and one shared context on the web and Windows.",
    domainPlaceholder: "https://getlooma.one",
    versionPlaceholder: `[v${LAUNCHER_VERSION}]`,
  },
  skipToContent: "Skip to main content",
  brand: {
    suiteName: "Looma One",
    tagline: "Docs, Sheets and Slides. One shared memory.",
    apps: {
      docs: "Looma Docs",
      sheets: "Looma Sheets",
      slides: "Looma Slides",
    },
  },
  nav,
  hero,
  journey,
  sharedContext,
  collaboration,
  desktop,
  compatibility,
  pricing,
  faqFinalCta,
  footer,
};
