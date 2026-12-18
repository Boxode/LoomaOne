import type { SiteContent } from "../types";

export const sharedContext: SiteContent["sharedContext"] = {
  telemetry: "T+00:24 · NÚCLEO LOOMA ONE",
  heading: "Una sola IA. Una sola memoria.",
  subheadline:
    "Cambia una cifra en Looma Sheets y mira cómo viaja por el hilo de luz hasta Looma Slides y Looma Docs al instante.",
  coreMessage: "No copias ni pegas entre pestañas: todo tu proyecto comparte el mismo contexto.",
  scenarios: [
    {
      id: "base",
      label: "Escenario actual ($432,800)",
      sheetsTotal: "$432,800",
      sheetsDelta: "+16%",
      slideHeadline: "Consolidado Q4: $432,800 (+16%)",
      docSummary:
        "El cierre actual alcanza $432,800 (+16%), manteniendo flujo positivo para abrir dos rutas regionales.",
    },
    {
      id: "optimista",
      label: "Simular cierre +24% ($462,600)",
      sheetsTotal: "$462,600",
      sheetsDelta: "+24%",
      slideHeadline: "Consolidado Q4: $462,600 (+24%)",
      docSummary:
        "Con el ajuste a $462,600 (+24%), el presupuesto habilita la segunda fase de expansión sin deuda.",
    },
  ],
  threads: [
    {
      id: "sheets-star",
      label: "Rango vivo C2:C5 → Estrella IA",
      detail: "Looma Sheets expone totales y fórmulas auditadas al núcleo compartido.",
    },
    {
      id: "star-docs",
      label: "Estrella IA → Párrafo ejecutivo",
      detail: "Looma Docs redacta conclusiones citando la cifra exacta del tablero.",
    },
    {
      id: "star-slides",
      label: "Estrella IA → Lámina 02",
      detail: "Looma Slides actualiza tarjetas, gráficas y títulos sin volver a exportar.",
    },
  ],
};
