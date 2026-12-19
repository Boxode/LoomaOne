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

export const esMXContent: SiteContent = {
  locale: "es-MX",
  meta: {
    title: "Looma One — La suite de oficina de IA de código abierto con una memoria compartida",
    description:
      "Looma One reúne Looma Docs, Looma Sheets y Looma Slides alrededor de una sola IA con contexto compartido en la web y en Windows.",
    domainPlaceholder: "[DOMINIO]",
    versionPlaceholder: `[v${LAUNCHER_VERSION}]`,
  },
  skipToContent: "Saltar al contenido principal",
  brand: {
    suiteName: "Looma One",
    tagline: "Docs, Sheets y Slides. Una sola memoria.",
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
