import type { Locale } from "@/features/landing/content/types";
import {
  CORE_OPEN_SOURCE_PERKS_EN,
  MODEL_CATEGORIES_EN,
  MODEL_CONSUMPTION_CATALOG_EN,
  ONE_TIME_CREDIT_PACKS_EN,
  PRICING_GUARANTEES_EN,
  PRICING_PLANS_EN,
  PRICING_SHORT_FAQ_EN,
} from "./pricing.en";

export type ModelCategory = "all" | "image" | "video" | "editing" | "suite";

export interface PricingPagePlan {
  id: "basico" | "pro" | "max" | "equipo";
  code: string;
  name: string;
  badge?: string;
  badgeColor?: "star" | "emerald" | "cyan" | "indigo";
  highlighted?: boolean;
  audience: string;
  monthlyPrice: string;
  monthlyStrikethrough?: string;
  annualMonthlyPrice: string;
  annualStrikethrough?: string;
  annualBilledTotal?: string;
  annualSavings?: string;
  creditsLabel: string;
  creditsAmount: number | null;
  outputs: Array<{
    label: string;
    category: Exclude<ModelCategory, "all">;
    note?: string;
  }>;
  highlights: string[];
  ownershipNote: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ModelConsumptionItem {
  id: string;
  name: string;
  providerTag: string;
  category: Exclude<ModelCategory, "all">;
  categoryLabel: string;
  unitLabel: string;
  creditsPerUnit: number;
  suiteIntegration: string;
}

export interface CreditPack {
  id: string;
  code: string;
  name: string;
  credits: number;
  priceUsd: string;
  unitRate: string;
  highlight: string;
}

export interface PricingGuarantee {
  code: string;
  title: string;
  detail: string;
}

export interface PricingFaqShort {
  question: string;
  answer: string;
}

export const PRICING_PLANS: PricingPagePlan[] = [
  {
    id: "basico",
    code: "01 // INICIAL",
    name: "Básico",
    audience: "Para dar tus primeros pasos con generación visual en Docs, Sheets, Slides y Studio.",
    monthlyPrice: "$10",
    monthlyStrikethrough: "$13",
    annualMonthlyPrice: "$8",
    annualStrikethrough: "$10",
    annualBilledTotal: "Facturado $96 al año",
    annualSavings: "Ahorras $24",
    creditsLabel: "1,000 créditos / mes",
    creditsAmount: 1000,
    outputs: [
      { label: "~250 imágenes en Nano Banana", category: "image" },
      { label: "~67 renders en Nano Banana Pro", category: "image" },
      { label: "~33 renders en Nano Banana Pro 4K", category: "image" },
      { label: "~200 imágenes en GPT-Image-1.5", category: "image" },
      { label: "~63 s de video en Seedance 2.0", category: "video" },
      { label: "~45 s de video en Kling 3.0 Pro", category: "video" },
    ],
    highlights: [
      "Looma Docs, Sheets, Slides y Windows (.msi) sin límites",
      "Edición fotográfica IA (fondo, recorte 4K e inpaint)",
      "Memoria compartida básica entre proyectos",
    ],
    ownershipNote: "Suite core gratis para siempre",
    ctaLabel: "Empezar con Básico",
    ctaHref: "/#hero",
  },
  {
    id: "pro",
    code: "02 // ESTUDIO",
    name: "Pro",
    badge: "MÁS POPULAR",
    badgeColor: "emerald",
    highlighted: true,
    audience:
      "Para creadores, analistas y diseñadores que producen presentaciones e imagen todos los días.",
    monthlyPrice: "$35",
    monthlyStrikethrough: "$44",
    annualMonthlyPrice: "$28",
    annualStrikethrough: "$35",
    annualBilledTotal: "Facturado $336 al año",
    annualSavings: "Ahorras $84",
    creditsLabel: "3,900 créditos / mes",
    creditsAmount: 3900,
    outputs: [
      { label: "~975 imágenes en Nano Banana", category: "image" },
      { label: "~260 renders en Nano Banana Pro", category: "image" },
      { label: "~130 renders en Nano Banana Pro 4K", category: "image" },
      { label: "~780 imágenes en GPT-Image-1.5", category: "image" },
      { label: "~243 s de video en Seedance 2.0", category: "video" },
      { label: "~177 s de video en Kling 3.0 Pro", category: "video" },
    ],
    highlights: [
      "Todo lo incluido en Básico sin límite de archivos",
      "Contexto compartido continuo entre Docs, Sheets y Slides",
      "IA local opcional en Windows y prioridad de cola GPU",
    ],
    ownershipNote: "Suite core gratis para siempre",
    ctaLabel: "Elegir Pro",
    ctaHref: "/#hero",
  },
  {
    id: "max",
    code: "03 // PRODUCCIÓN",
    name: "Studio Max",
    badge: "MEJOR VALOR",
    badgeColor: "star",
    audience:
      "Para estudios creativos y usuarios intensivos de video cinematográfico, edición por capas y decks.",
    monthlyPrice: "$60",
    monthlyStrikethrough: "$75",
    annualMonthlyPrice: "$48",
    annualStrikethrough: "$60",
    annualBilledTotal: "Facturado $576 al año",
    annualSavings: "Ahorras $144",
    creditsLabel: "6,800 créditos / mes",
    creditsAmount: 6800,
    outputs: [
      { label: "~1,700 imágenes en Nano Banana", category: "image" },
      { label: "~453 renders en Nano Banana Pro", category: "image" },
      { label: "~226 renders en Nano Banana Pro 4K", category: "image" },
      { label: "~1,360 imágenes en GPT-Image-1.5", category: "image" },
      { label: "~425 s de video en Seedance 2.0", category: "video" },
      { label: "~309 s de video en Kling 3.0 Pro", category: "video" },
    ],
    highlights: [
      "Máxima cuota mensual para Video IA, 4K y edición por capas",
      "Consistencia visual de marca aplicada directo a Looma Slides",
      "Colaboración en vivo multihilo y prioridad máxima",
    ],
    ownershipNote: "Suite core gratis para siempre",
    ctaLabel: "Elegir Studio Max",
    ctaHref: "/#hero",
  },
  {
    id: "equipo",
    code: "04 // EQUIPOS",
    name: "Enterprise",
    badge: "PARA EQUIPOS",
    badgeColor: "cyan",
    audience:
      "Volumen a medida, bolsa compartida de créditos y despliegue dedicado para organizaciones.",
    monthlyPrice: "A medida",
    annualMonthlyPrice: "A medida",
    annualBilledTotal: "Contrato y facturación flexible",
    creditsLabel: "Bolsa personalizada",
    creditsAmount: null,
    outputs: [
      { label: "Todo lo incluido en Studio Max", category: "suite" },
      { label: "Asignación de créditos compartida entre miembros", category: "suite" },
      { label: "Modelos aislados con retención cero garantizada", category: "image" },
      { label: "SLA dedicados y canales prioritarios en Discord", category: "video" },
    ],
    highlights: [
      "Permisos granulares por espacio de trabajo y proyecto",
      "Librerías compartidas de marca en Docs, Sheets y Slides",
      "Integraciones personalizadas y soporte directo del equipo",
    ],
    ownershipNote: "Despliegue híbrido nube / local",
    ctaLabel: "Hablar en Discord",
    ctaHref: "/contact",
  },
];

export const CORE_OPEN_SOURCE_PERKS = [
  "Looma Docs, Sheets, Slides y app de escritorio Windows (.msi)",
  "Edición manual, fórmulas estándar y trabajo sin conexión 100% ilimitado",
  "Importación y exportación .docx, .xlsx, .pptx, .pdf y .csv sin bloqueos",
  "Modo BYOK: conecta tus propias claves (OpenAI, Google, FAL o local) pagando $0 a Looma",
];

export const MODEL_CATEGORIES: Array<{ id: ModelCategory; label: string }> = [
  { id: "all", label: "Todos" },
  { id: "image", label: "Imagen IA" },
  { id: "video", label: "Video IA" },
  { id: "editing", label: "Edición de Fotos" },
  { id: "suite", label: "Suite Docs · Sheets · Slides" },
];

export const MODEL_CONSUMPTION_CATALOG: ModelConsumptionItem[] = [
  {
    id: "nano-banana",
    name: "Nano Banana",
    providerTag: "IMAGEN RÁPIDA · STUDIO",
    category: "image",
    categoryLabel: "Imagen IA",
    unitLabel: "imagen",
    creditsPerUnit: 4,
    suiteIntegration:
      "Conceptos rápidos, moodboards e ilustraciones para insertar en Docs y Slides.",
  },
  {
    id: "gpt-image-15",
    name: "GPT-Image-1.5",
    providerTag: "TIPOGRAFÍA Y DIAGRAMAS",
    category: "image",
    categoryLabel: "Imagen IA",
    unitLabel: "imagen",
    creditsPerUnit: 5,
    suiteIntegration: "Gráficas explicativas, portadas con texto legible y maquetas técnicas.",
  },
  {
    id: "flux-pro",
    name: "Flux Pro 1.1 / Kontext",
    providerTag: "FOTORREALISMO DE MARCA",
    category: "image",
    categoryLabel: "Imagen IA",
    unitLabel: "imagen",
    creditsPerUnit: 8,
    suiteIntegration: "Fotografía de producto y estilo editorial consistente entre láminas.",
  },
  {
    id: "nano-banana-pro",
    name: "Nano Banana Pro",
    providerTag: "RENDER ESTUDIO HD",
    category: "image",
    categoryLabel: "Imagen IA",
    unitLabel: "imagen",
    creditsPerUnit: 15,
    suiteIntegration: "Composición artística detallada y coherencia de personajes o iluminación.",
  },
  {
    id: "nano-banana-pro-4k",
    name: "Nano Banana Pro 4K",
    providerTag: "ULTRA ALTA RESOLUCIÓN",
    category: "image",
    categoryLabel: "Imagen IA",
    unitLabel: "imagen 4K",
    creditsPerUnit: 30,
    suiteIntegration: "Renders maestros en 4K listos para impresión ejecutiva o gran formato.",
  },
  {
    id: "seedance-2",
    name: "Seedance 2.0 Video",
    providerTag: "MOVIMIENTO CINEMATOGRÁFICO",
    category: "video",
    categoryLabel: "Video IA",
    unitLabel: "segundo",
    creditsPerUnit: 16,
    suiteIntegration: "Clips animados y secuencias visuales embebidas directo en Looma Slides.",
  },
  {
    id: "veo-31",
    name: "Veo 3.1 / Fast",
    providerTag: "VIDEO + AUDIO NATIVO",
    category: "video",
    categoryLabel: "Video IA",
    unitLabel: "segundo",
    creditsPerUnit: 20,
    suiteIntegration: "Escenas desde guion de Looma Docs con ambientación sonora integrada.",
  },
  {
    id: "kling-3-pro",
    name: "Kling 3.0 Pro",
    providerTag: "FÍSICA Y CÁMARA PRO",
    category: "video",
    categoryLabel: "Video IA",
    unitLabel: "segundo",
    creditsPerUnit: 22,
    suiteIntegration: "Control avanzado de cámara y continuidad realista para campañas.",
  },
  {
    id: "bg-remove",
    name: "Eliminación de fondo y recorte",
    providerTag: "HERRAMIENTA STUDIO",
    category: "editing",
    categoryLabel: "Edición de Fotos",
    unitLabel: "edición",
    creditsPerUnit: 1,
    suiteIntegration: "Aísla objetos y personas con borde limpio antes de pasarlos a Slides.",
  },
  {
    id: "vector-layers",
    name: "Vectorizado y separación de capas",
    providerTag: "HERRAMIENTA STUDIO",
    category: "editing",
    categoryLabel: "Edición de Fotos",
    unitLabel: "operación",
    creditsPerUnit: 2,
    suiteIntegration: "Convierte bocetos a SVG escalable y extrae paleta para documentos.",
  },
  {
    id: "inpaint-fill",
    name: "Inpaint / Relleno por máscara",
    providerTag: "EDICIÓN CONTEXTUAL",
    category: "editing",
    categoryLabel: "Edición de Fotos",
    unitLabel: "retoque",
    creditsPerUnit: 3,
    suiteIntegration: "Corrige o sustituye elementos específicos sin regenerar toda la escena.",
  },
  {
    id: "upscale-relight",
    name: "Reescalado 4K y reiluminación",
    providerTag: "MEJORA FOTOGRÁFICA",
    category: "editing",
    categoryLabel: "Edición de Fotos",
    unitLabel: "foto 4K",
    creditsPerUnit: 4,
    suiteIntegration: "Restaura nitidez y balance de luz en capturas importadas a informes.",
  },
  {
    id: "shared-memory-sync",
    name: "Memoria Compartida y edición offline",
    providerTag: "NÚCLEO LOOMA ONE",
    category: "suite",
    categoryLabel: "Suite",
    unitLabel: "ilimitado",
    creditsPerUnit: 0,
    suiteIntegration:
      "Enlazar rangos de Sheets hacia Docs/Slides, escribir y trabajar sin red es gratis.",
  },
  {
    id: "suite-ai-turn",
    name: "Redacción, fórmulas o síntesis contextual",
    providerTag: "COPILOTO INTEGRADO",
    category: "suite",
    categoryLabel: "Suite",
    unitLabel: "acción IA",
    creditsPerUnit: 1,
    suiteIntegration: "Resúmenes en Docs, fórmulas auditadas en Sheets y notas por bloque.",
  },
  {
    id: "deck-synth",
    name: "Armado completo de deck desde Docs + Sheets",
    providerTag: "TEJIDO AUTOMÁTICO",
    category: "suite",
    categoryLabel: "Suite",
    unitLabel: "deck",
    creditsPerUnit: 5,
    suiteIntegration:
      "Convierte un informe completo y sus métricas en una presentación estructurada.",
  },
];

export const PRICING_GUARANTEES: PricingGuarantee[] = [
  {
    code: "01",
    title: "Cancela cuando quieras",
    detail:
      "Sin permanencia forzosa ni penalizaciones. Tu biblioteca local permanece accesible siempre.",
  },
  {
    code: "02",
    title: "Reembolso si falla el render",
    detail:
      "Si una generación de imagen o video interrumpe o falla en servidor, devolvemos tus créditos al instante.",
  },
  {
    code: "03",
    title: "Código abierto — tuyo siempre",
    detail:
      "Looma Docs, Sheets, Slides y el cliente Windows (.msi) son libres y funcionan sin suscripción.",
  },
  {
    code: "04",
    title: "Compatible con BYOK e IA local",
    detail:
      "Conecta tus propias llaves API (OpenAI, Google, FAL) o ejecuta modelos locales sin pagar créditos Looma.",
  },
];

export const ONE_TIME_CREDIT_PACKS: CreditPack[] = [
  {
    id: "pack-500",
    code: "RECARGA // S",
    name: "Pack Exploración",
    credits: 500,
    priceUsd: "$5",
    unitRate: "$0.010 / crédito",
    highlight: "~125 imágenes Nano Banana o ~31 s en Seedance 2.0",
  },
  {
    id: "pack-2000",
    code: "RECARGA // M",
    name: "Pack Estudio",
    credits: 2000,
    priceUsd: "$19",
    unitRate: "$0.0095 / crédito",
    highlight: "~500 imágenes Nano Banana o ~90 s en Kling 3.0 Pro",
  },
  {
    id: "pack-5000",
    code: "RECARGA // L",
    name: "Pack Producción",
    credits: 5000,
    priceUsd: "$42",
    unitRate: "$0.0084 / crédito",
    highlight: "~333 renders Pro o ~312 s en Seedance 2.0",
  },
];

export const PRICING_SHORT_FAQ: PricingFaqShort[] = [
  {
    question: "¿Qué pasa si se terminan mis créditos antes de fin de mes?",
    answer:
      "Puedes seguir escribiendo, editando fórmulas, presentando y usando Memoria Compartida sin límite. Si necesitas más generación en la nube, añade un paquete único de créditos que nunca caducan o conecta tus propias llaves API (BYOK).",
  },
  {
    question: "¿Los paquetes de créditos comprados aparte caducan?",
    answer:
      "No. Mientras la cuota mensual de suscripción se renueva cada ciclo, los paquetes únicos (Top-Ups) no caducan nunca y solo se consumen después de usar tu asignación mensual.",
  },
  {
    question: "¿Puedo usar Looma One totalmente gratis sin suscribirme?",
    answer:
      "Sí. La suite principal (Docs, Sheets, Slides), el cliente de Windows (.msi) y los formatos estándar funcionan gratis y sin cuenta obligatoria. La suscripción financia el desarrollo abierto y cubre el cómputo en la nube de imagen, video y edición avanzada.",
  },
];

export function getPricingContent(locale: Locale = "en") {
  if (locale === "es-MX") {
    return {
      plans: PRICING_PLANS,
      coreOpenSourcePerks: CORE_OPEN_SOURCE_PERKS,
      modelCategories: MODEL_CATEGORIES,
      modelCatalog: MODEL_CONSUMPTION_CATALOG,
      guarantees: PRICING_GUARANTEES,
      creditPacks: ONE_TIME_CREDIT_PACKS,
      shortFaq: PRICING_SHORT_FAQ,
    };
  }
  return {
    plans: PRICING_PLANS_EN,
    coreOpenSourcePerks: CORE_OPEN_SOURCE_PERKS_EN,
    modelCategories: MODEL_CATEGORIES_EN,
    modelCatalog: MODEL_CONSUMPTION_CATALOG_EN,
    guarantees: PRICING_GUARANTEES_EN,
    creditPacks: ONE_TIME_CREDIT_PACKS_EN,
    shortFaq: PRICING_SHORT_FAQ_EN,
  };
}
