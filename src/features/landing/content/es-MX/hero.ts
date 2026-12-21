import type { SiteContent } from "../types";
import { LAUNCHER_VERSION } from "@/shared/lib/release-versions";

export const hero: SiteContent["hero"] = {
  telemetryIdle: "CONSTELACIÓN EN ESPERA",
  telemetryWeaving: "TEJIENDO CONTEXTO COMPARTIDO",
  telemetryDone: "UNIVERSO ENLAZADO · 3 APPS ACTIVAS",
  headline: "Todo tu espacio de trabajo, tejido en tiempo real.",
  headlineAccent: "tejido en tiempo real.",
  subheadline:
    "Docs, Sheets, Slides y PDF orquestados desde una sola memoria viva: velocidad nativa, privacidad local-first y cero copiar y pegar entre archivos.",
  openSource: {
    badgeLabel: "Código abierto",
    badgeText: "Gratis para siempre · sin tarjeta · sin anuncios",
    repoLabel: "Ver en GitHub",
    repoUrl: "https://github.com/boxode/looma-website",
    cloneCommand: "git clone https://github.com/boxode/looma-website.git",
    copyLabel: "Copiar comando",
    copiedLabel: "Copiado",
    promptEyebrow: "Pruébalo aquí · sin crear cuenta",
    pillars: [
      { id: "free", value: "$0", label: "Para siempre, sin tarjeta" },
      { id: "open", value: "100%", label: "Código abierto y auditable" },
      { id: "private", value: "0", label: "Anuncios o rastreadores" },
      { id: "platforms", value: "Web + Win", label: "La misma suite en ambos" },
    ],
  },
  promptLabel: "Describe el proyecto o entrega que quieres tejer",
  promptSubmitLabel: "Tejer universo",
  promptResetLabel: "Reiniciar vista",
  rotatingPlaceholders: [
    "Lanza mi cafetería de especialidad en Roma Norte...",
    "Plan de marketing del Q1 con presupuesto por canal...",
    "Reporte de ventas del mes listo para presentar...",
  ],
  examples: [
    {
      id: "cafeteria",
      chipLabel: "Lanza mi cafetería",
      promptText: "Lanza mi cafetería de especialidad con plan de arranque y costos",
      docs: {
        fileName: "Concepto_Cafeteria.ldoc",
        heading: "Bruma Café · Manifiesto de Apertura",
        lines: [
          "Propuesta: barra de tueste local con suscripción semanal de grano recién molido.",
          "Ubicación objetivo: local de 48 m² con barra abierta y flujo para llevar.",
          "Meta mes 1: equilibrar costos fijos mediante 95 tickets diarios promedio.",
        ],
      },
      sheets: {
        fileName: "Inversion_Inicial.lsht",
        columns: ["Partida", "Presupuesto", "Margen"],
        rows: [
          ["Máquina espresso", "$84,000", "Activo"],
          ["Insumos mes 1", "$21,500", "68%"],
          ["Renta y adecuación", "$46,000", "Fijo"],
          ["Proyección mes 1", "$148,200", "+24%"],
        ],
        formulaNote: "=SUMA(B2:B4) · vinculado a Slide 03",
        chartBars: [
          { label: "Sem 1", value: 42 },
          { label: "Sem 2", value: 58 },
          { label: "Sem 3", value: 76 },
          { label: "Sem 4", value: 94 },
        ],
      },
      slides: {
        fileName: "Pitch_Bruma.lsld",
        deckTitle: "Bruma Café · Pitch de Lanzamiento",
        cards: [
          {
            indexLabel: "01 / 03",
            title: "Identidad y barra de autor",
            caption: "Basado en el manifiesto de Looma Docs",
          },
          {
            indexLabel: "02 / 03",
            title: "Estructura de costos e ingresos",
            caption: "Rango en vivo B2:C5 de Looma Sheets",
          },
          {
            indexLabel: "03 / 03",
            title: "Ruta de apertura en 30 días",
            caption: "Calendario de proveedores y prueba piloto",
          },
        ],
      },
    },
    {
      id: "marketing-q1",
      chipLabel: "Plan de marketing del Q1",
      promptText: "Plan de marketing del Q1 con canales, metas y deck ejecutivo",
      docs: {
        fileName: "Estrategia_Q1.ldoc",
        heading: "Plan Trimestral Q1 · Crecimiento Orgánico",
        lines: [
          "Enfoque: reducir costo de adquisición priorizando contenido educativo y alianzas.",
          "Canal principal: boletín semanal, casos de uso reales y demostraciones en vivo.",
          "Cadencia: 3 entregas semanales coordinadas entre producto y comunidad.",
        ],
      },
      sheets: {
        fileName: "Presupuesto_Q1.lsht",
        columns: ["Canal", "Inversión", "ROAS"],
        rows: [
          ["Contenido & SEO", "$18,000", "4.2x"],
          ["Eventos locales", "$14,500", "3.1x"],
          ["Pauta segmentada", "$22,000", "2.8x"],
          ["Total Q1", "$54,500", "3.4x"],
        ],
        formulaNote: "=PROMEDIO(C2:C4) · actualizado",
        chartBars: [
          { label: "Ene", value: 48 },
          { label: "Feb", value: 71 },
          { label: "Mar", value: 89 },
          { label: "Cierre", value: 96 },
        ],
      },
      slides: {
        fileName: "Deck_Marketing_Q1.lsld",
        deckTitle: "Hoja de Ruta Q1 · Dirección",
        cards: [
          {
            indexLabel: "01 / 03",
            title: "Objetivos y narrativa Q1",
            caption: "Extraído de Estrategia_Q1.ldoc",
          },
          {
            indexLabel: "02 / 03",
            title: "Distribución de presupuesto",
            caption: "Tabla sincronizada con Presupuesto_Q1",
          },
          {
            indexLabel: "03 / 03",
            title: "Hitos de febrero y marzo",
            caption: "Responsables y entregables semanales",
          },
        ],
      },
    },
    {
      id: "ventas-mes",
      chipLabel: "Reporte de ventas del mes",
      promptText: "Reporte de ventas del mes con resumen ejecutivo y gráficas",
      docs: {
        fileName: "Resumen_Mensual.ldoc",
        heading: "Cierre Comercial · Octubre",
        lines: [
          "Resumen: la retención de cuentas recurrentes impulsó el crecimiento neto del periodo.",
          "Hallazgo clave: el segmento pyme duplicó renovaciones anuales frente al mes previo.",
          "Siguiente paso: expandir onboarding guiado en las primeras 48 horas.",
        ],
      },
      sheets: {
        fileName: "Ventas_Octubre.lsht",
        columns: ["Región", "Ingresos", "Var."],
        rows: [
          ["Centro", "$192,400", "+18%"],
          ["Norte", "$141,800", "+12%"],
          ["Bajío", "$98,600", "+21%"],
          ["Consolidado", "$432,800", "+16%"],
        ],
        formulaNote: "=CRECIMIENTO(B2:B4) · enlazado",
        chartBars: [
          { label: "S1", value: 54 },
          { label: "S2", value: 66 },
          { label: "S3", value: 82 },
          { label: "S4", value: 95 },
        ],
      },
      slides: {
        fileName: "Junta_Comercial.lsld",
        deckTitle: "Reporte Mensual · Junta Directiva",
        cards: [
          {
            indexLabel: "01 / 03",
            title: "Pulso comercial de octubre",
            caption: "Síntesis redactada desde Looma Docs",
          },
          {
            indexLabel: "02 / 03",
            title: "Desempeño por región",
            caption: "Cifras vivas de Ventas_Octubre.lsht",
          },
          {
            indexLabel: "03 / 03",
            title: "Prioridades del próximo cierre",
            caption: "Acciones enfocadas en retención",
          },
        ],
      },
    },
  ],
  primaryCta: "Probar gratis en la web",
  secondaryCta: "Descargar para Windows",
  secondaryCtaMeta: `[v${LAUNCHER_VERSION}] · .msi sin conexión`,
  tierLabels: {
    high: "ÓPTICA 3D ALTA",
    medium: "ÓPTICA 3D MEDIA",
    low: "MODO LIGERO",
  },
  reducedMotionNote: "Vista estática activa por preferencia de movimiento reducido.",
};
