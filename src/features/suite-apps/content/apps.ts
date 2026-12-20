import type { Locale } from "@/features/landing/content/types";
import { APP_PAGES_EN } from "./apps.en";
import { DOCS_VERSION } from "@/shared/lib/release-versions";

export type AppPageSlug = "docs" | "sheets" | "slides" | "pdf" | "desktop";

export type AppFeatureIcon =
  | "diff"
  | "memory"
  | "formats"
  | "speed"
  | "privacy"
  | "collab"
  | "formula"
  | "charts"
  | "design"
  | "sync"
  | "offline"
  | "native";

export interface AppFeatureCard {
  id: string;
  icon: AppFeatureIcon;
  eyebrow: string;
  title: string;
  description: string;
}

export interface AppSpecItem {
  label: string;
  value: string;
}

export interface DocsDemoSceneCopy {
  /** Tab label in the scene rail. */
  label: string;
  /** One-line description under the label. */
  summary: string;
  /** Headline caption under the animated page. */
  caption: string;
}

/**
 * Animated product demo for Looma Docs. Every string mirrors real app behavior:
 * inline AI suggestions (Tab / Ctrl+→ / Esc), right-click spelling fixes, and the
 * 15-template gallery (titles taken from the app's template catalog).
 */
export interface AppWorkbenchDocsData {
  kind: "docs";
  fileName: string;
  badge: string;
  ui: {
    tablistLabel: string;
    play: string;
    pause: string;
    status: {
      typing: string;
      suggestion: string;
      accepted: string;
      checking: string;
      correcting: string;
      fixed: string;
      gallery: string;
      opened: string;
    };
  };
  copilot: DocsDemoSceneCopy & {
    footnote: string;
    first: { typed: string; suggestion: string };
    second: { typed: string; suggestion: string };
    keys: { accept: string; word: string; dismiss: string };
  };
  spell: DocsDemoSceneCopy & {
    footnote: string;
    before: string;
    wrong: string;
    fix: string;
    alternative: string;
    after: string;
    menuHeader: string;
    addToDictionary: string;
    ignore: string;
  };
  templates: DocsDemoSceneCopy & {
    footnote: string;
    galleryTitle: string;
    countLabel: string;
    useLabel: string;
    items: Array<{ title: string; category: string; accent: string }>;
    /** Index in `items` of the template the demo opens. */
    pickIndex: number;
    preview: {
      kicker: string;
      title: string;
      subtitle: string;
      bannerHex: string;
      kickerHex: string;
      sections: string[];
    };
  };
}

export interface AppWorkbenchSheetsData {
  kind: "sheets";
  fileName: string;
  linkedDeck: string;
  scenarios: Array<{
    id: string;
    prompt: string;
    formula: string;
    summaryLabel: string;
    summaryValue: string;
    rows: Array<{ label: string; q1: string; delta: string }>;
    bars: number[];
  }>;
}

export interface AppWorkbenchSlidesData {
  kind: "slides";
  fileName: string;
  sourceDoc: string;
  sourceSheet: string;
  slides: Array<{
    index: string;
    tag: string;
    title: string;
    subtitle: string;
    metricLabel: string;
    metricValue: string;
  }>;
}

export interface AppWorkbenchDesktopData {
  kind: "desktop";
  installerName: string;
  systemSpecs: string;
  localTasks: Array<{
    id: string;
    app: "docs" | "sheets" | "slides";
    fileName: string;
    changeLabel: string;
  }>;
}

export interface AppWorkbenchPdfData {
  kind: "pdf";
  fileName: string;
  pageCount: number;
  signerName: string;
  sealHash: string;
  originalClause: string;
  editedClause: string;
  sensitiveFieldLabel: string;
  sensitiveFieldValue: string;
}

export type AppWorkbenchData =
  | AppWorkbenchDocsData
  | AppWorkbenchSheetsData
  | AppWorkbenchSlidesData
  | AppWorkbenchPdfData
  | AppWorkbenchDesktopData;

export interface AppPageData {
  slug: AppPageSlug;
  name: string;
  shortTag: string;
  aura: "docs" | "sheets" | "slides" | "star";
  accentHex: string;
  secondaryHex: string;
  paperAccentHex: string;
  seoTitle: string;
  seoDescription: string;
  telemetryTag: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  metaLine: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  formats: string[];
  workbench: AppWorkbenchData;
  featuresSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: AppFeatureCard[];
  };
  architectureSection: {
    eyebrow: string;
    title: string;
    description: string;
    specs: AppSpecItem[];
    memoryLinkLabel: string;
    memoryLinkHref: string;
  };
  launchSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    webLabel: string;
    webHref: string;
    desktopLabel: string;
    desktopHref: string;
    licenseNote: string;
  };
  familyCardSummary: string;
}

export const APP_ORDER: AppPageSlug[] = ["docs", "sheets", "slides", "pdf", "desktop"];

export const APP_PAGES: Record<AppPageSlug, AppPageData> = {
  docs: {
    slug: "docs",
    name: "Looma Docs",
    shortTag: ".docx · Rust + Tauri v2",
    aura: "docs",
    accentHex: "#22D3EE",
    secondaryHex: "#2F6BFF",
    paperAccentHex: "#0369A1",
    seoTitle: "Looma Docs — Procesador de textos nativo en Rust con IA local y MCP",
    seoDescription:
      "Procesador de textos de alto rendimiento en Rust + Tauri v2 con motor OpenXML .docx nativo, cinta de 11 pestañas, IA local integrada, soporte MCP y BYOK.",
    telemetryTag: "MÓDULO 01 · MOTOR RUST · .DOCX + IA LOCAL + MCP",
    eyebrow: "LOOMA DOCS · PROCESADOR NATIVO EN RUST",
    headline: "Fidelidad real en .docx. IA local y MCP en tu escritorio.",
    headlineAccent: "IA local y MCP",
    subheadline:
      "Construido sobre Rust y Tauri v2 con motor de maquetación OpenXML propio, métricas TrueType del sistema, cinta completa de 11 pestañas, IA local offline y conexión directa a servidores MCP.",
    metaLine: `v${DOCS_VERSION} disponible · Rust + Tauri v2 (cero Electron) · .docx nativo, PDF, IA local y BYOK`,
    primaryCta: { label: "Tejer un documento gratis", href: "/#hero" },
    secondaryCta: { label: "Descargar Looma One", href: "/apps/desktop" },
    formats: [".docx nativo", ".pdf", "MCP (HTTP/stdio)", "IA Local", "BYOK"],
    workbench: {
      kind: "docs",
      fileName: "Minuta_reunion.docx",
      badge: "Vista previa",
      ui: {
        tablistLabel: "Funciones de Looma Docs",
        play: "Reproducir",
        pause: "Pausar",
        status: {
          typing: "Escribiendo…",
          suggestion: "Sugerencia de IA",
          accepted: "Sugerencia aceptada",
          checking: "Revisando ortografía",
          correcting: "Corrección sugerida",
          fixed: "Palabra corregida",
          gallery: "Galería de plantillas",
          opened: "Plantilla abierta",
        },
      },
      copilot: {
        label: "Sugerencias con IA",
        summary: "Escribes y la IA propone cómo seguir la frase.",
        caption: "Tú empiezas la frase. La IA propone el resto.",
        footnote:
          "Con tu propia clave de API o con un modelo local (solo Windows). Se desactiva cuando quieras.",
        first: {
          typed: "La reunión de mañana se centrará en",
          suggestion: " revisar los avances del proyecto y definir los próximos pasos.",
        },
        second: {
          typed: "Antes de empezar, cada equipo",
          suggestion: " compartirá un breve resumen de su progreso.",
        },
        keys: { accept: "Aceptar", word: "Palabra a palabra", dismiss: "Descartar" },
      },
      spell: {
        label: "Ortografía",
        summary: "Detecta errores en español e inglés y propone la corrección.",
        caption: "Clic derecho sobre la palabra y elige la corrección.",
        footnote: "Diccionarios de español e inglés, con diccionario personal.",
        before: "También revisaremos el presupuesto y la ",
        wrong: "planificasion",
        fix: "planificación",
        alternative: "planificaciones",
        after: " del trimestre.",
        menuHeader: "Ortografía y gramática",
        addToDictionary: "+ Agregar al diccionario",
        ignore: "Ignorar esta palabra",
      },
      templates: {
        label: "Plantillas",
        summary: "Informes, cartas, propuestas, currículums y más.",
        caption: "Empieza con 15 plantillas.",
        footnote: "Corporativas, académicas, personales, técnicas y de gestión.",
        galleryTitle: "Más plantillas",
        countLabel: "15 plantillas",
        useLabel: "Usar plantilla",
        items: [
          { title: "Informe Ejecutivo", category: "Corporativo", accent: "#0B2545" },
          { title: "Propuesta Comercial", category: "Corporativo", accent: "#0F766E" },
          { title: "Carta Membretada", category: "Corporativo", accent: "#1D4ED8" },
          { title: "Plan de Proyecto", category: "Gestión", accent: "#6D28D9" },
          { title: "Tesis / Artículo APA 7", category: "Académico", accent: "#7C2D12" },
          { title: "Currículum Vitae", category: "Personal", accent: "#0F172A" },
        ],
        pickIndex: 1,
        preview: {
          kicker: "PROPUESTA COMERCIAL",
          title: "[Nombre de la propuesta]",
          subtitle: "Preparada para [Cliente]",
          bannerHex: "#134E4A",
          kickerHex: "#5EEAD4",
          sections: ["Alcance", "Entregables", "Cronograma", "Inversión"],
        },
      },
    },
    featuresSection: {
      eyebrow: "QUÉ INCLUYE POR DENTRO",
      title: "Ingeniería nativa en Rust para escribir sin límites ni cajas negras.",
      subtitle:
        "Cada capa —desde el parser OpenXML hasta el corrector ortográfico, la IA local y los servidores MCP— corre directo en tu equipo.",
      items: [
        {
          id: "rust-docx-engine",
          icon: "formats",
          eyebrow: "01 · MOTOR OPENXML EN RUST",
          title: "Maquetación 2D y fidelidad .docx 1:1",
          description:
            "Pipeline propio en Rust (roxmltree + ttf-parser) que lee estilos, temas, tablas, dibujos vectoriales y métricas reales de tus fuentes del sistema.",
        },
        {
          id: "local-ai-byok",
          icon: "diff",
          eyebrow: "02 · IA LOCAL + BYOK",
          title: "IA integrada offline o tus propias API keys",
          description:
            "Detecta tu RAM y núcleos de CPU para correr modelos locales en 127.0.0.1 sin subir archivos, o conecta Gemini, Claude, OpenAI y Grok.",
        },
        {
          id: "mcp-and-memory",
          icon: "memory",
          eyebrow: "03 · PROTOCOLO MCP + MEMORIA",
          title: "Servidores MCP y memoria por documento",
          description:
            "Conecta herramientas externas vía MCP (HTTP o stdio) para enriquecer sugerencias en línea mientras cada archivo conserva su memoria persistente.",
        },
        {
          id: "full-ribbon-backstage",
          icon: "design",
          eyebrow: "04 · INTERFAZ DE OFICINA COMPLETA",
          title: "Cinta de 11 pestañas, Backstage y tinta",
          description:
            "Inicio, Insertar, Diseño, Disposición, Referencias, Revisar, Vista, regla interactiva, esquema de navegación y capa de anotación con tinta.",
        },
        {
          id: "native-rust-tools",
          icon: "collab",
          eyebrow: "05 · RENDIMIENTO NATIVO",
          title: "Ortografía, conteo e impresión en Rust",
          description:
            "Conteo ultrarrápido de palabras, diccionario personal, diálogo nativo de archivos (rfd), detección de impresoras y recuperación automática de borradores.",
        },
        {
          id: "offline-vault",
          icon: "offline",
          eyebrow: "06 · PRIVACIDAD Y TAURI V2",
          title: "Ligero, auditable y 100% sin conexión",
          description:
            "Sin el peso de Electron: ejecutable nativo compilado con Tauri v2 para trabajar en local con total privacidad y exportación limpia a .docx y .pdf.",
        },
      ],
    },
    architectureSection: {
      eyebrow: "ARQUITECTURA RUST + TAURI V2",
      title: "Backend nativo en Rust + Frontend React 19 + Canvas Editor.",
      description:
        "Looma Docs separa estrictamente el motor nativo en Rust (OpenXML, fuentes TrueType, layout paginado, IA local y MCP) de la capa visual en React 19 y Zustand.",
      specs: [
        { label: "Motor de escritorio", value: "Rust + Tauri v2 (cero Electron)" },
        { label: "Pipeline .docx", value: "OpenXML → TrueType → Layout 2D nativo" },
        { label: "Inteligencia Artificial", value: "IA Local (127.0.0.1) · MCP · BYOK" },
        { label: "Intercambio y licencia", value: ".docx · .pdf · $0 Open Source" },
      ],
      memoryLinkLabel: "Explorar Memoria Compartida IA",
      memoryLinkHref: "/shared-memory",
    },
    launchSection: {
      eyebrow: "ÚSALO HOY MISMO",
      title: "Empieza a escribir en segundos, sin crear cuenta.",
      subtitle:
        "Prueba el editor completo directo en tu navegador o instala Looma One para trabajar sin conexión en Windows.",
      webLabel: "Abrir en el navegador",
      webHref: "/#hero",
      desktopLabel: "Ver Looma One (.msi)",
      desktopHref: "/apps/desktop",
      licenseNote: "Código abierto · Sin tarjeta · Sin anuncios ni telemetría invasiva",
    },
    familyCardSummary:
      "Procesador de textos nativo en Rust + Tauri v2 con motor .docx 1:1, IA local offline y MCP.",
  },

  sheets: {
    slug: "sheets",
    name: "Looma Sheets",
    shortTag: ".lsht · .xlsx",
    aura: "sheets",
    accentHex: "#10B981",
    secondaryHex: "#A3E635",
    paperAccentHex: "#047857",
    seoTitle: "Looma Sheets — Hojas de cálculo con fórmulas en lenguaje natural",
    seoDescription:
      "Convierte preguntas en español en fórmulas reales, tablas claras y gráficas sincronizadas automáticamente con tus documentos y presentaciones.",
    telemetryTag: "MÓDULO 02 · CÁLCULO Y LENGUAJE NATURAL",
    eyebrow: "LOOMA SHEETS · DATOS ENLAZADOS CON IA",
    headline: "Pregunta en español. Obtén fórmulas auditables.",
    headlineAccent: "auditables.",
    subheadline:
      "Olvídate de memorizar sintaxis anidadas. Pide un margen, un comparativo o una proyección y obtén la fórmula exacta conectada a tus reportes y láminas.",
    metaLine: "Gratis en web y Windows .msi · Celdas auditables · Compatible con .xlsx y .csv",
    primaryCta: { label: "Generar una hoja gratis", href: "/#hero" },
    secondaryCta: { label: "Descargar Looma One", href: "/apps/desktop" },
    formats: [".lsht", ".xlsx", ".csv", ".tsv", ".pdf"],
    workbench: {
      kind: "sheets",
      fileName: "Proyeccion_Financiera.lsht",
      linkedDeck: "Rango B2:D5 vinculado a Slides",
      scenarios: [
        {
          id: "margin",
          prompt: "Calcula margen neto del Q1 por línea",
          formula: '=PROMEDIO.SI(C2:C5,">0",D2:D5)',
          summaryLabel: "Margen promedio ponderado",
          summaryValue: "31.4%",
          rows: [
            { label: "Barra espresso", q1: "$148,200", delta: "+24.2%" },
            { label: "Suscripción grano", q1: "$64,500", delta: "+38.6%" },
            { label: "Repostería local", q1: "$39,800", delta: "+19.0%" },
            { label: "Eventos privados", q1: "$28,400", delta: "+41.5%" },
          ],
          bars: [44, 62, 78, 92],
        },
        {
          id: "growth",
          prompt: "Simula +20% en suscripción semanal",
          formula: "=SUMA(B2:B5)+B3*0.20",
          summaryLabel: "Ingreso proyectado mensual",
          summaryValue: "$293,800",
          rows: [
            { label: "Barra espresso", q1: "$148,200", delta: "+24.2%" },
            { label: "Suscripción grano", q1: "$77,400", delta: "+48.1%" },
            { label: "Repostería local", q1: "$39,800", delta: "+19.0%" },
            { label: "Eventos privados", q1: "$28,400", delta: "+41.5%" },
          ],
          bars: [52, 74, 84, 98],
        },
        {
          id: "anomaly",
          prompt: "Detecta partidas con mayor variación",
          formula: '=MAX(D2:D5) & " en " & INDICE(A2:A5,COINCIDIR(MAX(D2:D5),D2:D5,0))',
          summaryLabel: "Mayor crecimiento detectado",
          summaryValue: "Eventos (+41.5%)",
          rows: [
            { label: "Eventos privados", q1: "$28,400", delta: "+41.5%" },
            { label: "Suscripción grano", q1: "$64,500", delta: "+38.6%" },
            { label: "Barra espresso", q1: "$148,200", delta: "+24.2%" },
            { label: "Repostería local", q1: "$39,800", delta: "+19.0%" },
          ],
          bars: [96, 86, 61, 49],
        },
      ],
    },
    featuresSection: {
      eyebrow: "QUÉ INCLUYE POR DENTRO",
      title: "Precisión numérica sin barreras técnicas.",
      subtitle:
        "Todas las fórmulas generadas por la IA quedan visibles, editables y comprobables en cualquier celda.",
      items: [
        {
          id: "nl-formulas",
          icon: "formula",
          eyebrow: "01 · LENGUAJE NATURAL",
          title: "Fórmulas reales desde una frase",
          description:
            "Escribe lo que buscas calcular en español sencillo y Looma Sheets redacta la fórmula transparente lista para auditar.",
        },
        {
          id: "linked-ranges",
          icon: "sync",
          eyebrow: "02 · RANGOS VIVOS",
          title: "Conecta celdas a Docs y Slides",
          description:
            "Marca un rango o total como fuente pública del proyecto: tus textos y diapositivas se actualizan en cuanto cambia un dato.",
        },
        {
          id: "instant-charts",
          icon: "charts",
          eyebrow: "03 · VISUALIZACIÓN",
          title: "Gráficas limpias en un clic",
          description:
            "Genera series de barras, tendencias y comparativos ejecutivos con tipografía tabular alineada y sin adornos confusos.",
        },
        {
          id: "xlsx-csv",
          icon: "formats",
          eyebrow: "04 · COMPATIBILIDAD",
          title: "Importa .xlsx y .csv al instante",
          description:
            "Trae tus libros actuales de Excel o exportaciones bancarias en CSV manteniendo fórmulas estándar, formatos de moneda y fechas.",
        },
        {
          id: "what-if",
          icon: "speed",
          eyebrow: "05 · ESCENARIOS",
          title: "Simulaciones sin duplicar hojas",
          description:
            "Compara presupuestos base contra escenarios optimistas o conservadores en segundos sin perder la tabla original.",
        },
        {
          id: "offline-calc",
          icon: "offline",
          eyebrow: "06 · MOTOR LOCAL",
          title: "Recálculo instantáneo sin red",
          description:
            "En Looma One para Windows el motor de fórmulas corre 100% local sobre tu equipo, ideal para archivos confidenciales.",
        },
      ],
    },
    architectureSection: {
      eyebrow: "ARQUITECTURA ABIERTA",
      title: "Celdas auditables conectadas al resto de tu suite.",
      description:
        "Nunca más un reporte desactualizado por olvidar pegar una tabla nueva. Looma Sheets publica sus rangos directamente hacia Docs y Slides.",
      specs: [
        { label: "Formato nativo", value: ".lsht (tablas abiertas)" },
        { label: "Intercambio", value: ".xlsx · .csv · .tsv · .pdf" },
        { label: "Transparencia IA", value: "Fórmula visible en cada celda" },
        { label: "Licencia de uso", value: "$0 para siempre · Open Source" },
      ],
      memoryLinkLabel: "Ver flujo completo de Memoria IA",
      memoryLinkHref: "/shared-memory",
    },
    launchSection: {
      eyebrow: "ÚSALO HOY MISMO",
      title: "Convierte tus datos en claridad sin pagar licencias.",
      subtitle:
        "Prueba un caso real en el navegador o trabaja tus modelos financieros de forma local en Windows.",
      webLabel: "Probar ahora en la web",
      webHref: "/#hero",
      desktopLabel: "Ver Looma One (.msi)",
      desktopHref: "/apps/desktop",
      licenseNote: "Cálculo manual y edición offline siempre libres de créditos",
    },
    familyCardSummary:
      "Fórmulas en español auditable, gráficas limpias y rangos enlazados hacia Docs y Slides.",
  },

  slides: {
    slug: "slides",
    name: "Looma Slides",
    shortTag: ".lsld · .pptx",
    aura: "slides",
    accentHex: "#F97316",
    secondaryHex: "#EA580C",
    paperAccentHex: "#C2410C",
    seoTitle: "Looma Slides — Presentaciones vivas sincronizadas con tus datos",
    seoDescription:
      "Crea decks ejecutivos desde un documento o tabla. Cambia entre temas de marca y mantén cada métrica actualizada automáticamente.",
    telemetryTag: "MÓDULO 03 · PRESENTACIONES VIVAS",
    eyebrow: "LOOMA SLIDES · NARRATIVA SINCRONIZADA",
    headline: "Tus láminas siempre al día. Cero capturas viejas.",
    headlineAccent: "Cero capturas viejas.",
    subheadline:
      "Construye presentaciones directamente a partir de tus documentos y hojas de cálculo. Si ajustas el presupuesto antes de entrar a sala, tu deck ya está actualizado.",
    metaLine: "Gratis en web y Windows .msi · Temas adaptativos · Exportación limpia a .pptx y PDF",
    primaryCta: { label: "Crear una presentación gratis", href: "/#hero" },
    secondaryCta: { label: "Descargar Looma One", href: "/apps/desktop" },
    formats: [".lsld", ".pptx", ".pdf", "4K PNG"],
    workbench: {
      kind: "slides",
      fileName: "Pitch_Bruma.lsld",
      sourceDoc: "Manifiesto_Apertura.ldoc",
      sourceSheet: "Proyeccion_Financiera.lsht",
      slides: [
        {
          index: "01",
          tag: "PORTADA ENLAZADA",
          title: "Bruma Café · Expansión Roma Norte",
          subtitle: "Resumen ejecutivo generado desde Manifiesto_Apertura.ldoc",
          metricLabel: "Meta Mes 1",
          metricValue: "$148,200 MXN",
        },
        {
          index: "02",
          tag: "DATOS EN VIVO · SHEETS",
          title: "Estructura financiera y punto de equilibrio",
          subtitle: "Cifras vinculadas a las celdas B2:D5 en Proyeccion_Financiera.lsht",
          metricLabel: "Margen Q1",
          metricValue: "31.4% neto",
        },
        {
          index: "03",
          tag: "PLAN DE EJECUCIÓN",
          title: "Ruta de lanzamiento en 30 días",
          subtitle: "Hitos sincronizados con responsables y presupuesto por semana",
          metricLabel: "Tickets objetivo",
          metricValue: "95 / día",
        },
      ],
    },
    featuresSection: {
      eyebrow: "QUÉ INCLUYE POR DENTRO",
      title: "Diseño editorial automático conectado a tus números.",
      subtitle:
        "Dedica tu energía al mensaje: Looma Slides organiza jerarquías, alineación y sincronización de datos.",
      items: [
        {
          id: "live-kpi-cards",
          icon: "sync",
          eyebrow: "01 · CERO DESFASES",
          title: "Cifras siempre sincronizadas",
          description:
            "Inserta indicadores o tablas de Looma Sheets como bloques vivos que cambian solos cuando actualizas la hoja origen.",
        },
        {
          id: "theme-switch",
          icon: "design",
          eyebrow: "02 · DIRECCIÓN VISUAL",
          title: "Cambios de tema en un clic",
          description:
            "Alterna entre Obsidiana, Luz Estelar o Editorial manteniendo contraste accesible y proporciones limpias en todas las láminas.",
        },
        {
          id: "from-doc",
          icon: "memory",
          eyebrow: "03 · FLUJO DIRECTO",
          title: "Sintetiza un documento entero",
          description:
            "Señala un archivo de Looma Docs y genera una estructura completa de portada, hallazgos, tabla y cierre en segundos.",
        },
        {
          id: "pptx-export",
          icon: "formats",
          eyebrow: "04 · COMPATIBILIDAD",
          title: "Abre y exporta .pptx y PDF",
          description:
            "Lleva tus presentaciones a cualquier proyector o cliente exportando PowerPoint editable (.pptx) o PDF de alta nitidez.",
        },
        {
          id: "speaker-flow",
          icon: "speed",
          eyebrow: "05 · PRESENTACIÓN",
          title: "Notas de orador y vista rápida",
          description:
            "Prepara guiones automáticos por lámina basados en tu documento completo para presentar con seguridad en cualquier reunión.",
        },
        {
          id: "offline-deck",
          icon: "offline",
          eyebrow: "06 · EN CUALQUIER LUGAR",
          title: "Presenta sin Wi-Fi en Windows",
          description:
            "En salas sin conexión o viajes, Looma One reproduce tus decks locales sin depender de la nube.",
        },
      ],
    },
    architectureSection: {
      eyebrow: "ARQUITECTURA ABIERTA",
      title: "Presentaciones construidas sobre hechos, no copias estáticas.",
      description:
        "Cada lámina guarda la referencia exacta al documento o rango de celdas que le dio origen, preservando trazabilidad completa.",
      specs: [
        { label: "Formato nativo", value: ".lsld (estructura abierta)" },
        { label: "Intercambio", value: ".pptx · .pdf · PNG 4K" },
        { label: "Temas integrados", value: "Obsidiana · Luz Estelar · Editorial" },
        { label: "Licencia de uso", value: "$0 para siempre · Open Source" },
      ],
      memoryLinkLabel: "Ver cómo enlaza Docs y Sheets",
      memoryLinkHref: "/shared-memory",
    },
    launchSection: {
      eyebrow: "ÚSALO HOY MISMO",
      title: "Presenta con cifras vivas en menos de un minuto.",
      subtitle:
        "Prueba tejer un proyecto completo en el inicio o lleva la suite nativa en tu laptop Windows.",
      webLabel: "Crear deck en la web",
      webHref: "/#hero",
      desktopLabel: "Ver Looma One (.msi)",
      desktopHref: "/apps/desktop",
      licenseNote: "Exportación completa a .pptx y PDF incluida gratis",
    },
    familyCardSummary:
      "Diapositivas sincronizadas en vivo con tus docs y tablas, con cambio de tema instantáneo.",
  },

  pdf: {
    slug: "pdf",
    name: "Looma PDF",
    shortTag: ".pdf · PDF/A · OCR",
    aura: "slides",
    accentHex: "#FB7185",
    secondaryHex: "#E11D48",
    paperAccentHex: "#BE123C",
    seoTitle: "Looma PDF — Edita, firma, aplica OCR y organiza PDFs sin licencias caras",
    seoDescription:
      "Alternativa profesional a Acrobat Pro: edita texto nativo en PDF, firma con sello verificable, censura datos sensibles, aplica OCR offline y une o divide páginas.",
    telemetryTag: "MÓDULO 04 · EDICIÓN Y FIRMA PDF PRO",
    eyebrow: "LOOMA PDF · EDITOR Y FIRMA PROFESIONAL",
    headline: "Edita, firma y protege tus PDFs. Sin rentas mensuales.",
    headlineAccent: "Sin rentas mensuales.",
    subheadline:
      "Modifica texto e imágenes directo dentro del PDF, agrega firmas manuscritas y sellos verificables, aplica OCR a escaneos y censura información confidencial 100% local.",
    metaLine:
      "Gratis en web y Windows .msi · Estándar ISO PDF / PDF/A · OCR y redacción permanente",
    primaryCta: { label: "Abrir Looma PDF gratis", href: "/#hero" },
    secondaryCta: { label: "Descargar Looma One", href: "/apps/desktop" },
    formats: [".pdf", "PDF/A", "OCR", ".docx", "Firma"],
    workbench: {
      kind: "pdf",
      fileName: "Contrato_Arrendamiento_Roma.pdf",
      pageCount: 4,
      signerName: "C. Tovar · Dirección Operativa",
      sealHash: "SHA256: 9F4E·21C8·A7B0",
      originalClause:
        "Cláusula 4.ª — La vigencia inicial será de doce (12) meses con renovación automática bajo aviso previo de quince días.",
      editedClause:
        "Cláusula 4.ª — La vigencia inicial será de veinticuatro (24) meses con opción preferente de renovación y tope anual INPC.",
      sensitiveFieldLabel: "Cuenta CLABE / RFC",
      sensitiveFieldValue: "012180015492837104 · BRU260112MX9",
    },
    featuresSection: {
      eyebrow: "QUÉ INCLUYE POR DENTRO",
      title: "Todo el poder de un editor PDF profesional, sin muros de pago.",
      subtitle:
        "Diseñado para contratos, facturas, expedientes legales y entregables finales que exigen precisión absoluta.",
      items: [
        {
          id: "native-pdf-edit",
          icon: "diff",
          eyebrow: "01 · EDICIÓN NATIVA",
          title: "Edita texto e imágenes directo en el PDF",
          description:
            "Corrige cláusulas, montos, fechas o encabezados preservando tipografía, márgenes y maquetación original sin reconvertir a Word.",
        },
        {
          id: "sign-and-seal",
          icon: "privacy",
          eyebrow: "02 · FIRMA Y SELLO",
          title: "Firmas manuscritas y sellos verificables",
          description:
            "Inserta tu firma vectorial, rúbrica por página y sello de integridad con huella criptográfica y fecha exacta.",
        },
        {
          id: "permanent-redaction",
          icon: "formats",
          eyebrow: "03 · PRIVACIDAD REAL",
          title: "Redacción y censura permanente",
          description:
            "Elimina definitivamente RFC, números de cuenta o datos personales del archivo subyacente, no solo tapándolos con un cuadro negro.",
        },
        {
          id: "offline-ocr",
          icon: "speed",
          eyebrow: "04 · RECONOCIMIENTO OCR",
          title: "Convierte escaneos en texto buscable",
          description:
            "Reconoce texto en español e inglés sobre documentos escaneados o fotografías para copiar, buscar y editar al instante.",
        },
        {
          id: "merge-split-pages",
          icon: "design",
          eyebrow: "05 · ORGANIZADOR",
          title: "Une, divide, rota y comprime páginas",
          description:
            "Combina múltiples PDFs en un solo expediente, extrae páginas específicas, reordena arrastrando y reduce peso sin perder nitidez.",
        },
        {
          id: "suite-bridge-pdf",
          icon: "memory",
          eyebrow: "06 · SUITE CONECTADA",
          title: "Envía tablas o texto hacia Docs y Sheets",
          description:
            "Extrae tablas de estados de cuenta directo a Looma Sheets o transforma un PDF cerrado en un documento editable dentro de Looma Docs.",
        },
      ],
    },
    architectureSection: {
      eyebrow: "ESTÁNDAR ABIERTO Y PRIVADO",
      title: "Tus contratos y expedientes nunca salen de tu control.",
      description:
        "Looma PDF procesa páginas, firmas, OCR y censuras localmente en tu navegador o en Windows nativo, cumpliendo compatibilidad con PDF estándar y archivo PDF/A.",
      specs: [
        { label: "Estándar compatible", value: "PDF 1.7 / 2.0 · PDF/A archivado" },
        { label: "Seguridad", value: "Censura permanente + cifrado AES-256" },
        { label: "Procesamiento", value: "Local-first en web y Windows .msi" },
        { label: "Licencia de uso", value: "$0 para siempre · Sin suscripción" },
      ],
      memoryLinkLabel: "Ver compatibilidad de formatos",
      memoryLinkHref: "/#compatibility",
    },
    launchSection: {
      eyebrow: "ÚSALO HOY MISMO",
      title: "Firma y edita tus PDFs en segundos, sin pagar suscripciones.",
      subtitle:
        "Abre archivos desde tu navegador o instala Looma One para procesar expedientes confidenciales 100% sin conexión.",
      webLabel: "Abrir en el navegador",
      webHref: "/#hero",
      desktopLabel: "Ver Looma One (.msi)",
      desktopHref: "/apps/desktop",
      licenseNote: "Sin marcas de agua · Sin límite de páginas · Código abierto",
    },
    familyCardSummary:
      "Edita texto nativo en PDF, firma con sello, aplica OCR offline y censura datos sensibles.",
  },

  desktop: {
    slug: "desktop",
    name: "Looma One",
    shortTag: "Windows .msi",
    aura: "star",
    accentHex: "#FFF4E0",
    secondaryHex: "#22D3EE",
    paperAccentHex: "#B45309",
    seoTitle: "Looma One (.msi) — La suite completa sin conexión en Windows",
    seoDescription:
      "Instala Looma One en Windows 10 y 11 para abrir archivos locales, calcular fórmulas y editar docs y decks 100% offline con sincronización ordenada.",
    telemetryTag: "MÓDULO 04 · WINDOWS 10/11 · LOCAL-FIRST",
    eyebrow: "Looma One · WINDOWS 64-BIT OFFLINE",
    headline: "Toda la suite en tu equipo. Cero dependencia de la nube.",
    headlineAccent: "de la nube.",
    subheadline:
      "Un solo instalador nativo ligero en Rust + Tauri v2 que reúne Looma One, Looma Docs, Looma Sheets, Looma Slides y Looma PDF para abrir carpetas locales, trabajar sin señal y sincronizar al reconectar.",
    metaLine: "Windows 10 / 11 (64-bit) · Instalador .msi verificable · Arquitectura local-first",
    primaryCta: { label: "Probar en web mientras descargas", href: "/#hero" },
    secondaryCta: { label: "Ver compatibilidad de formatos", href: "/#compatibility" },
    formats: ["Win 10/11 x64", "100% Offline", ".docx .xlsx .pptx", "Sync en cola"],
    workbench: {
      kind: "desktop",
      installerName: "LoomaOne-Setup-Win64.msi",
      systemSpecs: "Windows 10 / 11 (64-bit) · Disco local cifrado · Cola CRDT ordenada",
      localTasks: [
        {
          id: "t1",
          app: "docs",
          fileName: "Contrato_Proveedor.ldoc",
          changeLabel: "Sección 3 revisada en modo local",
        },
        {
          id: "t2",
          app: "sheets",
          fileName: "Costos_Q1.lsht",
          changeLabel: "14 celdas recalculadas sin conexión",
        },
        {
          id: "t3",
          app: "slides",
          fileName: "Deck_Directivo.lsld",
          changeLabel: "Lámina 02 actualizada con datos locales",
        },
      ],
    },
    featuresSection: {
      eyebrow: "QUÉ INCLUYE POR DENTRO",
      title: "Velocidad nativa en tu escritorio sin perder la sincronización.",
      subtitle:
        "Pensado para quienes trabajan con archivos confidenciales en disco o necesitan confiabilidad total sin Wi-Fi.",
      items: [
        {
          id: "true-offline",
          icon: "offline",
          eyebrow: "01 · LOCAL-FIRST",
          title: "Edición completa sin internet",
          description:
            "Redacta documentos, ejecuta fórmulas en Sheets y presenta decks aunque desconectes el Wi-Fi o trabajes en modo avión.",
        },
        {
          id: "ordered-sync",
          icon: "sync",
          eyebrow: "02 · RECONEXIÓN SEGURA",
          title: "Cola de sincronización determinista",
          description:
            "Cada cambio guardado offline queda en una cola ordenada por tiempo para fusionarse sin sobrescribir trabajo de tu equipo.",
        },
        {
          id: "local-files",
          icon: "native",
          eyebrow: "03 · TU DISCO DURO",
          title: "Abre carpetas y archivos locales",
          description:
            "Trabaja directo sobre tus directorios de Windows en .docx, .xlsx, .pptx, .csv o formatos nativos de Looma.",
        },
        {
          id: "all-three-apps",
          icon: "memory",
          eyebrow: "04 · SUITE UNIFICADA",
          title: "Docs, Sheets y Slides en una app",
          description:
            "Cambia entre texto, cálculo y láminas dentro de la misma ventana con enlaces locales activos entre ellos.",
        },
        {
          id: "privacy-win",
          icon: "privacy",
          eyebrow: "05 · PRIVACIDAD",
          title: "Cero anuncios ni telemetría oculta",
          description:
            "Tus archivos privados no se usan para entrenar modelos ni salen de tu computadora si trabajas en modo local.",
        },
        {
          id: "open-audit",
          icon: "formats",
          eyebrow: "06 · CÓDIGO ABIERTO",
          title: "Instalador transparente y auditable",
          description:
            "Construido sobre código abierto verificable. Gratis para uso personal, estudiantil y profesional desde el primer día.",
        },
      ],
    },
    architectureSection: {
      eyebrow: "ESPECIFICACIONES DE ESCRITORIO",
      title: "Compilado con Rust + Tauri v2 para arranque instantáneo.",
      description:
        "Sin procesos pesados de Electron: Looma One usa WebView del sistema y backend nativo en Rust para abrir archivos locales, detectar fuentes e impresoras y correr IA local.",
      specs: [
        { label: "Arquitectura nativa", value: "Rust + Tauri v2 (Win64 & macOS)" },
        { label: "Suite incluida", value: "Looma One · Docs · Sheets · Slides · PDF" },
        { label: "IA y extensibilidad", value: "IA Local offline · MCP · BYOK" },
        { label: "Licencia de uso", value: "$0 para siempre · Open Source" },
      ],
      memoryLinkLabel: "Ver sección de escritorio en inicio",
      memoryLinkHref: "/#desktop",
    },
    launchSection: {
      eyebrow: "LISTO PARA WINDOWS Y WEB",
      title: "Empieza en la web hoy o prepara tu instalador local.",
      subtitle:
        "Mientras publicamos la descarga directa firmada en el portal, ya puedes probar toda la suite gratis desde el navegador.",
      webLabel: "Probar suite en la web",
      webHref: "/#hero",
      desktopLabel: "Ver notas de versión y formatos",
      desktopHref: "/#compatibility",
      licenseNote: "Compilación abierta verificable · Web y Win64 100% sincronizados",
    },
    familyCardSummary:
      "Aplicación nativa para Windows 10/11 con Docs, Sheets y Slides 100% funcionales sin conexión.",
  },
};

export function getAppPage(slug: string, locale: Locale = "en"): AppPageData | null {
  if (
    slug === "docs" ||
    slug === "sheets" ||
    slug === "slides" ||
    slug === "pdf" ||
    slug === "desktop"
  ) {
    return locale === "es-MX" ? APP_PAGES[slug] : APP_PAGES_EN[slug];
  }
  return null;
}

export function getSiblingApps(current: AppPageSlug, locale: Locale = "en"): AppPageData[] {
  const source = locale === "es-MX" ? APP_PAGES : APP_PAGES_EN;
  return APP_ORDER.filter((slug) => slug !== current).map((slug) => source[slug]);
}
