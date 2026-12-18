import type { SiteContent } from "../types";

export const compatibility: SiteContent["compatibility"] = {
  telemetry: "T+00:56 · COMPATIBILIDAD DE ARCHIVOS",
  heading: "Tus archivos actuales entran y salen sin fricción.",
  subheadline:
    "Abre tus entregables existentes, edítalos dentro de Looma One y expórtalos cuando necesites compartir con clientes o colegas.",
  importLabel: "ENTRADA",
  coreLabel: "NÚCLEO LOOMA ONE",
  exportLabel: "SALIDA LIMPIA",
  honestyNote:
    "Compatibilidad centrada en texto, estilos, tablas, fórmulas estándar y láminas; las macros heredadas de terceros no se ejecutan.",
  formats: [
    {
      ext: ".docx",
      targetApp: "docs",
      appLabel: "Looma Docs",
      note: "Importa y exporta documentos con títulos, listas, tablas y comentarios.",
    },
    {
      ext: ".xlsx",
      targetApp: "sheets",
      appLabel: "Looma Sheets",
      note: "Conserva hojas, formatos numéricos y fórmulas de uso cotidiano.",
    },
    {
      ext: ".pptx",
      targetApp: "slides",
      appLabel: "Looma Slides",
      note: "Abre presentaciones editables y exporta láminas limpias.",
    },
    {
      ext: ".pdf",
      targetApp: "star",
      appLabel: "Looma PDF",
      note: "Edita texto nativo, firma con sello, aplica OCR y organiza páginas en Looma PDF.",
    },
    {
      ext: ".csv",
      targetApp: "sheets",
      appLabel: "Looma Sheets",
      note: "Carga tablas de datos en segundos con detección automática de columnas.",
    },
  ],
};
