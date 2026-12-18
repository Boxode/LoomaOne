import type { SiteContent } from "../types";

export const journey: SiteContent["journey"] = {
  telemetry: "T+00:12 · TRAVESÍA PLANETARIA",
  heading: "Tres mundos diseñados para pensar contigo.",
  scrollHint: "Desplaza para recorrer cada órbita",
  stops: [
    {
      id: "docs",
      telemetry: "PLANETA 01 · ESCRITURA",
      appName: "Looma Docs",
      headline: "Selecciona un párrafo, dile qué quieres y acepta o rechaza el cambio.",
      flows: [
        "Edición directa sobre el texto con control de cambios visible.",
        "Tono y longitud ajustables sin reescribir desde cero.",
        "Citas automáticas desde tus hojas y notas del proyecto.",
      ],
    },
    {
      id: "sheets",
      telemetry: "PLANETA 02 · DATOS",
      appName: "Looma Sheets",
      headline: "Describe la fórmula en lenguaje natural.",
      flows: [
        "Convierte preguntas en fórmulas reales y auditables.",
        "Detecta anomalías y limpia columnas en un paso.",
        "Publica rangos vivos hacia documentos y presentaciones.",
      ],
    },
    {
      id: "slides",
      telemetry: "PLANETA 03 · PRESENTACIONES",
      appName: "Looma Slides",
      headline: "Convierte este documento en una presentación con tu marca.",
      flows: [
        "Genera estructura visual respetando tipografía y paleta.",
        "Mantiene gráficas enlazadas a tus celdas de origen.",
        "Adapta el ritmo de láminas para lectura o exposición.",
      ],
    },
  ],
  docsDemo: {
    fileName: "Propuesta_Cliente.ldoc",
    promptChip: 'IA: "Hazlo más concreto e incluye el dato del cierre"',
    originalText:
      "Durante este periodo logramos avanzar de forma positiva en varias cuentas clave y mejorar la estabilidad operativa del equipo.",
    proposedText:
      "En octubre elevamos 16% el ingreso consolidado ($432,800) gracias a la retención en Centro y Bajío, duplicando renovaciones anuales.",
    acceptLabel: "Aceptar cambio",
    rejectLabel: "Rechazar",
    resetLabel: "Ver comparación",
    acceptedBadge: "Cambio aplicado al documento",
    rejectedBadge: "Se conservó la redacción original",
  },
  sheetsDemo: {
    fileName: "Finanzas_Q4.lsht",
    presets: [
      {
        id: "margen",
        naturalQuery: "Suma ingresos de regiones con margen mayor a 15%",
        formula: '=SUMAR.SI(D2:D4, ">15%", C2:C4)',
        resultLabel: "Resultado vivo",
        resultValue: "$291,000",
      },
      {
        id: "promedio",
        naturalQuery: "Calcula el ticket promedio ponderado por región",
        formula: "=PROMEDIO(C2:C4)",
        resultLabel: "Promedio regional",
        resultValue: "$144,267",
      },
      {
        id: "proyeccion",
        naturalQuery: "Proyecta el cierre con crecimiento de 12% mensual",
        formula: "=SUMA(C2:C4)*1.12",
        resultLabel: "Cierre proyectado",
        resultValue: "$484,736",
      },
    ],
    rows: [
      { item: "Cuentas Centro", region: "Centro", amount: "$192,400", margin: "18%" },
      { item: "Cuentas Norte", region: "Norte", amount: "$141,800", margin: "12%" },
      { item: "Cuentas Bajío", region: "Bajío", amount: "$98,600", margin: "21%" },
    ],
  },
  slidesDemo: {
    fileName: "Deck_Marca.lsld",
    sourceDocSnippet: "Fuente: Propuesta_Cliente.ldoc + Finanzas_Q4.lsht",
    themes: [
      { id: "obsidian", label: "Modo Noche" },
      { id: "starlight", label: "Luz Cálida" },
    ],
    slides: [
      {
        index: "01",
        title: "Pulso del trimestre",
        subtitle: "Resumen ejecutivo tejido desde Looma Docs",
        metric: "+16% YoY",
      },
      {
        index: "02",
        title: "Ingresos por región",
        subtitle: "Rango B2:D4 sincronizado desde Looma Sheets",
        metric: "$432,800",
      },
      {
        index: "03",
        title: "Plan de expansión",
        subtitle: "Próximos pasos para cuentas recurrentes",
        metric: "Q1 · 2027",
      },
    ],
  },
};
