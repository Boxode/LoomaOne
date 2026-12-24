import type { SiteContent } from "../types";

export const footer: SiteContent["footer"] = {
  telemetryStamp: "TELEMETRY // SECTOR LOOMA-01 · WEB + WIN64",
  statusText: "Shared AI Core · Ready on web & desktop",
  description:
    "Change a number in Sheets and the report and slides follow. Built in Rust, free on the web and Windows.",
  columns: [
    {
      heading: "Suite",
      links: [
        { label: "Looma Docs", href: "/apps/docs" },
        { label: "Looma Sheets", href: "/apps/sheets" },
        { label: "Looma Slides", href: "/apps/slides" },
        { label: "Looma PDF", href: "/apps/pdf" },
        { label: "Looma One", href: "/apps/desktop" },
        { label: "Argus Zero", href: "/apps/argus-zero" },
      ],
    },
    {
      heading: "Platform",
      links: [
        { label: "Try free on the web", href: "/#hero" },
        { label: "Shared AI Memory", href: "/shared-memory" },
        { label: "File compatibility", href: "/#compatibility" },
        { label: "Pricing & models", href: "/pricing" },
      ],
    },
    {
      heading: "Legal & Support",
      links: [
        { label: "News", href: "/blog" },
        { label: "Press kit", href: "/press-kit" },
        { label: "FAQ", href: "/faq" },
        { label: "Privacy notice", href: "/privacy" },
        { label: "Terms of service", href: "/terms" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  legalNote: "Final legal documents will be published prior to general availability.",
  copyright: "© 2026 Looma One",
};
