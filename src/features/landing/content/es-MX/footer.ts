import type { SiteContent } from "../types";

export const footer: SiteContent["footer"] = {
  telemetryStamp: "TELEMETRÍA // SECTOR LOOMA-01 · WEB + WIN64",
  statusText: "Núcleo IA compartido · Listo en web y escritorio",
  description:
    "Cambia una cifra en Sheets y el informe y las láminas la siguen. Hecho en Rust, gratis en la web y en Windows.",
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
      heading: "Plataforma",
      links: [
        { label: "Probar gratis en la web", href: "/#hero" },
        { label: "Memoria Compartida IA", href: "/#shared-context" },
        { label: "Compatibilidad de archivos", href: "/#compatibility" },
        { label: "Precios y modelos", href: "/pricing" },
      ],
    },
    {
      heading: "Legal y soporte",
      links: [
        { label: "Noticias", href: "/blog" },
        { label: "Press kit", href: "/press-kit" },
        { label: "Preguntas frecuentes", href: "/faq" },
        { label: "Aviso de privacidad", href: "/privacy" },
        { label: "Términos de servicio", href: "/terms" },
        { label: "Contacto", href: "/contact" },
      ],
    },
  ],
  legalNote: "Documentos legales finales disponibles antes del lanzamiento público.",
  copyright: "© 2026 Looma One",
};
