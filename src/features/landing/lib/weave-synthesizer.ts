import type { HeroScriptedExample, Locale } from "@/features/landing/content";

type Lang = "es" | "en";

type DomainId =
  | "software"
  | "event"
  | "education"
  | "food"
  | "health"
  | "commerce"
  | "finance"
  | "creative"
  | "realestate"
  | "general";

interface TopicContext {
  rawPrompt: string;
  normalized: string;
  lang: Lang;
  title: string;
  slug: string;
  currency: string;
  horizon: string;
  domain: DomainId;
}

const LEAD_STOPWORDS_ES = new Set([
  "crea",
  "crear",
  "genera",
  "generar",
  "haz",
  "hazme",
  "hacer",
  "disena",
  "diseña",
  "organiza",
  "organizar",
  "arma",
  "armar",
  "prepara",
  "preparar",
  "planea",
  "planear",
  "planifica",
  "lanza",
  "lanzar",
  "quiero",
  "necesito",
  "un",
  "una",
  "unos",
  "unas",
  "el",
  "la",
  "los",
  "las",
  "para",
  "sobre",
  "acerca",
  "proyecto",
  "plan",
  "de",
  "del",
]);

const LEAD_STOPWORDS_EN = new Set([
  "create",
  "build",
  "make",
  "generate",
  "design",
  "organize",
  "plan",
  "launch",
  "draft",
  "prepare",
  "want",
  "need",
  "a",
  "an",
  "the",
  "for",
  "about",
  "project",
  "my",
  "our",
]);

const SLUG_SKIP = new Set([
  "de",
  "del",
  "la",
  "el",
  "los",
  "las",
  "un",
  "una",
  "en",
  "con",
  "para",
  "por",
  "sobre",
  "and",
  "or",
  "the",
  "of",
  "in",
  "with",
  "for",
  "to",
  "a",
  "an",
]);

const DOMAIN_KEYWORDS: Array<{ id: DomainId; words: string[] }> = [
  {
    id: "software",
    words: [
      "app",
      "software",
      "saas",
      "plataforma",
      "platform",
      "web",
      "codigo",
      "api",
      "ia",
      "ai",
      "bot",
      "dashboard",
      "juego",
      "videojuego",
      "game",
      "aplicacion",
      "sistema",
      "startup",
      "crm",
      "erp",
    ],
  },
  {
    id: "event",
    words: [
      "evento",
      "event",
      "torneo",
      "tournament",
      "boda",
      "wedding",
      "fiesta",
      "party",
      "conferencia",
      "conference",
      "hackathon",
      "festival",
      "concierto",
      "concert",
      "taller",
      "workshop",
      "expo",
      "cumple",
    ],
  },
  {
    id: "education",
    words: [
      "escuela",
      "escolar",
      "school",
      "tesis",
      "thesis",
      "curso",
      "course",
      "clase",
      "academia",
      "academy",
      "universidad",
      "estudio",
      "study",
      "robotica",
      "robotics",
      "diplomado",
      "investigacion",
      "research",
      "capacitacion",
      "ciencia",
    ],
  },
  {
    id: "food",
    words: [
      "cafeter",
      "coffee",
      "restaurante",
      "restaurant",
      "cocina",
      "kitchen",
      "panader",
      "bakery",
      "taquer",
      "bar",
      "menu",
      "comida",
      "food",
      "pastel",
      "pizza",
      "hamburgues",
      "bistro",
    ],
  },
  {
    id: "health",
    words: [
      "clinica",
      "clinic",
      "gym",
      "gimnasio",
      "fitness",
      "salud",
      "health",
      "dental",
      "nutric",
      "entrenamiento",
      "training",
      "medit",
      "bienestar",
      "wellness",
      "yoga",
      "terapia",
      "hospital",
      "spa",
    ],
  },
  {
    id: "commerce",
    words: [
      "tienda",
      "store",
      "shop",
      "ecommerce",
      "marca",
      "brand",
      "ropa",
      "clothing",
      "producto",
      "product",
      "catalogo",
      "inventario",
      "zapater",
      "joyer",
      "boutique",
    ],
  },
  {
    id: "finance",
    words: [
      "presupuesto",
      "budget",
      "finanz",
      "finance",
      "ahorro",
      "savings",
      "inversion",
      "invest",
      "viaje",
      "trip",
      "travel",
      "vacaciones",
      "gasto",
      "expense",
      "contab",
      "flujo",
    ],
  },
  {
    id: "creative",
    words: [
      "podcast",
      "youtube",
      "canal",
      "channel",
      "contenido",
      "content",
      "redes",
      "social",
      "campana",
      "campaign",
      "marketing",
      "video",
      "libro",
      "book",
      "novela",
      "guion",
      "script",
      "musica",
      "revista",
    ],
  },
  {
    id: "realestate",
    words: [
      "inmobil",
      "real estate",
      "casa",
      "house",
      "depto",
      "departamento",
      "arquitect",
      "remodela",
      "construc",
      "oficina",
      "local",
    ],
  },
];

function stripDiacritics(input: string): string {
  return input.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function detectLanguage(normalized: string, fallbackLocale?: Locale): Lang {
  const spanishHits = (
    normalized.match(
      /\b(de|para|con|una|un|el|la|los|las|proyecto|plan|presupuesto|tienda|escuela|evento|torneo|reporte|venta|como)\b/g
    ) ?? []
  ).length;
  const englishHits = (
    normalized.match(
      /\b(the|for|with|and|my|our|build|create|budget|store|launch|plan|report|school|event|fitness|app)\b/g
    ) ?? []
  ).length;

  if (englishHits > spanishHits) return "en";
  if (spanishHits > englishHits) return "es";
  return fallbackLocale === "en" ? "en" : "es";
}

function capitalizeWord(word: string): string {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function extractSubjectTitle(rawPrompt: string, lang: Lang): string {
  const cleaned = rawPrompt.trim().replace(/\s+/g, " ");
  const words = cleaned.split(" ");
  const stops = lang === "en" ? LEAD_STOPWORDS_EN : LEAD_STOPWORDS_ES;

  let start = 0;
  while (start < words.length - 1) {
    const token = stripDiacritics(words[start].toLowerCase()).replace(/[^a-z0-9]/g, "");
    if (!stops.has(token)) break;
    start += 1;
  }

  const slice = words.slice(start).join(" ").trim() || cleaned;
  const trimmed = slice.length > 44 ? `${slice.slice(0, 41).trimEnd()}...` : slice;
  return capitalizeWord(trimmed);
}

function buildFileSlug(title: string): string {
  const tokens = stripDiacritics(title)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !/^\d+$/.test(w) && !SLUG_SKIP.has(w));

  const picked = (tokens.length > 0 ? tokens : ["Looma", "Proyecto"]).slice(0, 2);
  return picked.map(capitalizeWord).join("_");
}

function detectCurrency(raw: string, normalized: string): string {
  if (raw.includes("€") || normalized.includes("eur")) return "€";
  if (normalized.includes("usd") || normalized.includes("dolar")) return "US$";
  return "$";
}

function detectHorizon(raw: string, normalized: string, lang: Lang): string {
  const qMatch = raw.match(/\bQ[1-4]\b/i);
  if (qMatch) return qMatch[0].toUpperCase();
  if (normalized.includes("anual") || normalized.includes("ano") || normalized.includes("year")) {
    return lang === "en" ? "Year 1" : "Año 1";
  }
  if (normalized.includes("semana") || normalized.includes("week")) {
    return lang === "en" ? "4 weeks" : "4 semanas";
  }
  if (normalized.includes("trimest") || normalized.includes("quarter")) {
    return lang === "en" ? "90 days" : "90 días";
  }
  return lang === "en" ? "Month 1" : "Mes 1";
}

function matchesKeyword(normalized: string, kw: string): boolean {
  if (kw.length <= 4) {
    return new RegExp(`(?:^|[^a-z0-9])${kw}(?:$|[^a-z0-9])`).test(normalized);
  }
  return normalized.includes(kw);
}

function detectDomain(normalized: string): DomainId {
  let best: DomainId = "general";
  let bestScore = 0;

  for (const entry of DOMAIN_KEYWORDS) {
    let score = 0;
    for (const kw of entry.words) {
      if (matchesKeyword(normalized, kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry.id;
    }
  }
  return best;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededPercent(seed: number, offset: number, min: number, max: number): number {
  const v = (seed >>> ((offset % 4) * 6)) & 0xff;
  return min + (v % (max - min + 1));
}

function buildContext(rawPrompt: string, locale?: Locale): TopicContext {
  const normalized = stripDiacritics(rawPrompt.trim().toLowerCase());
  const lang = detectLanguage(normalized, locale);
  const title = extractSubjectTitle(rawPrompt, lang);
  const slug = buildFileSlug(title);
  const currency = detectCurrency(rawPrompt, normalized);
  const horizon = detectHorizon(rawPrompt, normalized, lang);
  const domain = detectDomain(normalized);

  return { rawPrompt, normalized, lang, title, slug, currency, horizon, domain };
}

function makeBars(
  seed: number,
  labels: [string, string, string, string]
): Array<{ label: string; value: number }> {
  const b1 = seededPercent(seed, 0, 28, 46);
  const b2 = seededPercent(seed, 1, 48, 66);
  const b3 = seededPercent(seed, 2, 68, 84);
  const b4 = seededPercent(seed, 3, 86, 98);
  return [
    { label: labels[0], value: b1 },
    { label: labels[1], value: b2 },
    { label: labels[2], value: b3 },
    { label: labels[3], value: b4 },
  ];
}

function fmtMoney(currency: string, base: number): string {
  return `${currency}${base.toLocaleString("en-US")}`;
}

/**
 * Generates a coherent, domain-tailored 3-app preview (Docs, Sheets, Slides)
 * deterministically from any arbitrary prompt with zero API latency or cost.
 */
export function synthesizeHeroUniverse(rawPrompt: string, locale?: Locale): HeroScriptedExample {
  const ctx = buildContext(rawPrompt, locale);
  const seed = hashSeed(ctx.normalized);
  const { title, slug, currency, horizon, lang, domain } = ctx;
  const c1 = (3 + (seed % 7)) * 2500;
  const c2 = (2 + ((seed >>> 3) % 5)) * 1800;
  const c3 = (2 + ((seed >>> 6) % 4)) * 1400;
  const targetRev = c1 + c2 + c3 + 9500;
  const inlineTitle = title.charAt(0).toLowerCase() + title.slice(1);

  const periodLabels: [string, string, string, string] =
    lang === "en" ? ["Wk 1", "Wk 2", "Wk 3", "Wk 4"] : ["Sem 1", "Sem 2", "Sem 3", "Sem 4"];
  const chartBars = makeBars(seed, periodLabels);

  if (lang === "en") {
    return buildEnglishDomainExample(ctx, seed, c1, c2, c3, targetRev, chartBars);
  }

  switch (domain) {
    case "software":
      return {
        id: `semantic-${domain}`,
        chipLabel: title,
        promptText: rawPrompt,
        generatedMode: "semantic",
        docs: {
          fileName: `${slug}_Arquitectura.ldoc`,
          heading: `${title} · Plan Técnico`,
          lines: [
            `Alcance inicial: liberar núcleo funcional de ${inlineTitle} en sprints semanales.`,
            `Experiencia clave: flujo ligero en web y escritorio con sincronización de estado en vivo.`,
            `Criterio de éxito (${horizon}): validar adopción con los primeros 250 usuarios activos.`,
          ],
        },
        sheets: {
          fileName: `${slug}_Roadmap.lsht`,
          columns: ["Módulo", "Inversión", "Meta"],
          rows: [
            ["Núcleo MVP", fmtMoney(currency, c1), "Sem 2"],
            ["UI & Accesibilidad", fmtMoney(currency, c2), "Sem 3"],
            ["QA & Telemetría", fmtMoney(currency, c3), "99.9%"],
            [`Lanzamiento ${horizon}`, fmtMoney(currency, targetRev), "+32%"],
          ],
          formulaNote: `=SUMA(B2:B4) · ligado a Slide 02`,
          chartBars,
        },
        slides: {
          fileName: `${slug}_Pitch.lsld`,
          deckTitle: `${title} · Hoja de Ruta`,
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Problema y solución",
              caption: "Sincronizado con Looma Docs",
            },
            {
              indexLabel: "02 / 03",
              title: "Presupuesto de desarrollo",
              caption: "Rango B2:C5 de Looma Sheets",
            },
            {
              indexLabel: "03 / 03",
              title: `Hitos de ${horizon}`,
              caption: "Plan de lanzamiento semanal",
            },
          ],
        },
      };

    case "event":
      return {
        id: `semantic-${domain}`,
        chipLabel: title,
        promptText: rawPrompt,
        generatedMode: "semantic",
        docs: {
          fileName: `${slug}_Logistica.ldoc`,
          heading: `${title} · Guía Operativa`,
          lines: [
            `Formato del encuentro: agenda modular diseñada para maximizar asistencia y participación.`,
            `Producción: control centralizado de sede, registro de asistentes, sonido y señalización.`,
            `Meta de convocatoria: completar el 100% de cupos antes del cierre de ${horizon}.`,
          ],
        },
        sheets: {
          fileName: `${slug}_Presupuesto.lsht`,
          columns: ["Partida", "Presupuesto", "Estado"],
          rows: [
            ["Sede y montaje", fmtMoney(currency, c1), "Reservado"],
            ["Producción y audio", fmtMoney(currency, c2), "Cotizado"],
            ["Kits y difusión", fmtMoney(currency, c3), "En curso"],
            [`Balance ${horizon}`, fmtMoney(currency, targetRev), "Cubierto"],
          ],
          formulaNote: "=SUMA(B2:B4) · vinculado a Slide 02",
          chartBars,
        },
        slides: {
          fileName: `${slug}_Presentacion.lsld`,
          deckTitle: `${title} · Dossier`,
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Concepto y programa",
              caption: "Extraído de Looma Docs",
            },
            {
              indexLabel: "02 / 03",
              title: "Desglose financiero",
              caption: "Celdas vivas B2:C5 de Sheets",
            },
            {
              indexLabel: "03 / 03",
              title: "Cronograma de operación",
              caption: "Checklist previo al evento",
            },
          ],
        },
      };

    case "education":
      return {
        id: `semantic-${domain}`,
        chipLabel: title,
        promptText: rawPrompt,
        generatedMode: "semantic",
        docs: {
          fileName: `${slug}_Programa.ldoc`,
          heading: `${title} · Estructura Académica`,
          lines: [
            `Propósito formativo: dominar fundamentos y aplicación práctica mediante entregas guiadas.`,
            `Metodología: sesiones cortas, laboratorio activo y rúbrica transparente de evaluación.`,
            `Entregable final (${horizon}): proyecto funcional documentado y presentado ante grupo.`,
          ],
        },
        sheets: {
          fileName: `${slug}_Cronograma.lsht`,
          columns: ["Etapa", "Recursos", "Avance"],
          rows: [
            ["Material y guías", fmtMoney(currency, c2), "Fase 1"],
            ["Prácticas / kits", fmtMoney(currency, c1), "Fase 2"],
            ["Evaluación piloto", fmtMoney(currency, c3), "Fase 3"],
            [`Cierre ${horizon}`, fmtMoney(currency, targetRev), "96%"],
          ],
          formulaNote: "=PROMEDIO(C2:C5) · ligado a Slide 03",
          chartBars,
        },
        slides: {
          fileName: `${slug}_Resumen.lsld`,
          deckTitle: `${title} · Plan Académico`,
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Objetivos y temario",
              caption: "Vinculado a Looma Docs",
            },
            {
              indexLabel: "02 / 03",
              title: "Recursos e hitos",
              caption: "Rango B2:C5 desde Sheets",
            },
            {
              indexLabel: "03 / 03",
              title: "Criterios de entrega",
              caption: `Calendario de ${horizon}`,
            },
          ],
        },
      };

    case "health":
      return {
        id: `semantic-${domain}`,
        chipLabel: title,
        promptText: rawPrompt,
        generatedMode: "semantic",
        docs: {
          fileName: `${slug}_Protocolo.ldoc`,
          heading: `${title} · Plan Integral`,
          lines: [
            `Modelo de atención: diagnóstico inicial claro y seguimiento continuo con métricas reales.`,
            `Experiencia de usuario: agenda sin fricción, recordatorios útiles y progreso visible.`,
            `Objetivo ${horizon}: sostener una tasa de continuidad superior al 82% en activos.`,
          ],
        },
        sheets: {
          fileName: `${slug}_Capacidad.lsht`,
          columns: ["Programa", "Ingreso", "Retención"],
          rows: [
            ["Valoración base", fmtMoney(currency, c2), "92%"],
            ["Plan mensual", fmtMoney(currency, c1), "85%"],
            ["Seguimiento pro", fmtMoney(currency, c3), "88%"],
            [`Proyección ${horizon}`, fmtMoney(currency, targetRev), "+18%"],
          ],
          formulaNote: "=SUMA(B2:B5) · conectado a Slide 02",
          chartBars,
        },
        slides: {
          fileName: `${slug}_Deck.lsld`,
          deckTitle: `${title} · Propuesta`,
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Enfoque de bienestar",
              caption: "Resumen vivo de Looma Docs",
            },
            {
              indexLabel: "02 / 03",
              title: "Capacidad y retención",
              caption: "Datos B2:C5 de Looma Sheets",
            },
            {
              indexLabel: "03 / 03",
              title: "Ruta de crecimiento",
              caption: `Metas para ${horizon}`,
            },
          ],
        },
      };

    case "commerce":
      return {
        id: `semantic-${domain}`,
        chipLabel: title,
        promptText: rawPrompt,
        generatedMode: "semantic",
        docs: {
          fileName: `${slug}_Comercial.ldoc`,
          heading: `${title} · Lanzamiento Comercial`,
          lines: [
            `Propuesta de marca: catálogo curado con diferenciación clara y entrega ágil.`,
            `Canales de venta: tienda digital directa, contenido orgánico y recomendaciones verificadas.`,
            `Meta ${horizon}: equilibrar adquisición con margen bruto saludable desde el primer lote.`,
          ],
        },
        sheets: {
          fileName: `${slug}_Margenes.lsht`,
          columns: ["Concepto", "Monto", "Margen"],
          rows: [
            ["Lote inicial", fmtMoney(currency, c1), "64%"],
            ["Empaque y envíos", fmtMoney(currency, c3), "Fijo"],
            ["Pauta digital", fmtMoney(currency, c2), "3.4x"],
            [`Ventas ${horizon}`, fmtMoney(currency, targetRev), "+26%"],
          ],
          formulaNote: "=MARGEN(B2:B5) · ligado a Slide 02",
          chartBars,
        },
        slides: {
          fileName: `${slug}_Marca.lsld`,
          deckTitle: `${title} · Deck Comercial`,
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Identidad y catálogo",
              caption: "Base textual de Looma Docs",
            },
            {
              indexLabel: "02 / 03",
              title: "Costos y punto de equilibrio",
              caption: "Celdas vivas de Sheets",
            },
            { indexLabel: "03 / 03", title: "Plan de tracción", caption: `Embudo de ${horizon}` },
          ],
        },
      };

    case "finance":
      return {
        id: `semantic-${domain}`,
        chipLabel: title,
        promptText: rawPrompt,
        generatedMode: "semantic",
        docs: {
          fileName: `${slug}_Finanzas.ldoc`,
          heading: `${title} · Control Financiero`,
          lines: [
            `Regla principal: separar gastos esenciales, metas programadas y fondo de reserva.`,
            `Disciplina de seguimiento: conciliación semanal sin hojas sueltas ni fórmulas rotas.`,
            `Meta para ${horizon}: mantener un colchón mínimo del 18% sin comprometer liquidez.`,
          ],
        },
        sheets: {
          fileName: `${slug}_Flujo.lsht`,
          columns: ["Categoría", "Asignado", "Peso"],
          rows: [
            ["Rubro principal", fmtMoney(currency, c1), "48%"],
            ["Operación y traslados", fmtMoney(currency, c2), "24%"],
            ["Fondo de reserva", fmtMoney(currency, c3), "18%"],
            [`Disponible ${horizon}`, fmtMoney(currency, targetRev), "100%"],
          ],
          formulaNote: "=SUMA(B2:B4) · actualizado en Slide 02",
          chartBars,
        },
        slides: {
          fileName: `${slug}_Resumen.lsld`,
          deckTitle: `${title} · Balance`,
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Criterios de asignación",
              caption: "Reglas desde Looma Docs",
            },
            {
              indexLabel: "02 / 03",
              title: "Distribución del capital",
              caption: "Rangos reales de Sheets",
            },
            {
              indexLabel: "03 / 03",
              title: "Escenario de reserva",
              caption: `Proyección a ${horizon}`,
            },
          ],
        },
      };

    case "creative":
      return {
        id: `semantic-${domain}`,
        chipLabel: title,
        promptText: rawPrompt,
        generatedMode: "semantic",
        docs: {
          fileName: `${slug}_Editorial.ldoc`,
          heading: `${title} · Línea Editorial`,
          lines: [
            `Voz y formato: piezas directas pensadas para captar atención en los primeros segundos.`,
            `Cadencia de publicación: serie pilar reutilizable en formatos cortos y newsletter.`,
            `Objetivo ${horizon}: convertir audiencia orgánica en comunidad activa recurrente.`,
          ],
        },
        sheets: {
          fileName: `${slug}_Metricas.lsht`,
          columns: ["Formato", "Inversión", "Impacto"],
          rows: [
            ["Pieza principal", fmtMoney(currency, c1), "+34%"],
            ["Clips cortos", fmtMoney(currency, c3), "4.8%"],
            ["Distribución org.", fmtMoney(currency, c2), "Activo"],
            [`Alcance ${horizon}`, fmtMoney(currency, targetRev), "2.9x"],
          ],
          formulaNote: "=PROMEDIO(C2:C5) · ligado a Slide 02",
          chartBars,
        },
        slides: {
          fileName: `${slug}_Propuesta.lsld`,
          deckTitle: `${title} · Pitch Creativo`,
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Narrativa y audiencia",
              caption: "Guion base de Looma Docs",
            },
            {
              indexLabel: "02 / 03",
              title: "Rendimiento por canal",
              caption: "Cifras vivas de Sheets",
            },
            {
              indexLabel: "03 / 03",
              title: "Calendario editorial",
              caption: `Entregas de ${horizon}`,
            },
          ],
        },
      };

    case "food":
    case "realestate":
    default:
      return {
        id: `semantic-${domain}`,
        chipLabel: title,
        promptText: rawPrompt,
        generatedMode: "semantic",
        docs: {
          fileName: `${slug}_Plan.ldoc`,
          heading: `${title} · Documento Base`,
          lines: [
            `Visión general: estructurar ${title.toLowerCase()} con prioridades claras y costos controlados.`,
            `Operación: coordinar recursos, responsables y entregables compartidos en un solo núcleo.`,
            `Meta ${horizon}: validar resultados clave desde la primera etapa con métricas medibles.`,
          ],
        },
        sheets: {
          fileName: `${slug}_Numeros.lsht`,
          columns: ["Partida", "Presupuesto", "Avance"],
          rows: [
            ["Base e infraestructura", fmtMoney(currency, c1), "Listo"],
            ["Operación inicial", fmtMoney(currency, c2), "En curso"],
            ["Difusión y arranque", fmtMoney(currency, c3), "68%"],
            [`Meta ${horizon}`, fmtMoney(currency, targetRev), "+24%"],
          ],
          formulaNote: "=SUMA(B2:B4) · vinculado a Slide 02",
          chartBars,
        },
        slides: {
          fileName: `${slug}_Deck.lsld`,
          deckTitle: `${title} · Presentación`,
          cards: [
            {
              indexLabel: "01 / 03",
              title: "Visión y alcance",
              caption: "Sincronizado con Looma Docs",
            },
            {
              indexLabel: "02 / 03",
              title: "Estructura financiera",
              caption: "Rango B2:C5 de Looma Sheets",
            },
            { indexLabel: "03 / 03", title: `Plan de ${horizon}`, caption: "Próximos pasos clave" },
          ],
        },
      };
  }
}

function buildEnglishDomainExample(
  ctx: TopicContext,
  seed: number,
  c1: number,
  c2: number,
  c3: number,
  targetRev: number,
  chartBars: Array<{ label: string; value: number }>
): HeroScriptedExample {
  const { title, slug, currency, horizon, domain } = ctx;
  const domainTag = domain === "general" ? "Workspace" : capitalizeWord(domain);

  return {
    id: `semantic-${domain}`,
    chipLabel: title,
    promptText: ctx.rawPrompt,
    generatedMode: "semantic",
    docs: {
      fileName: `${slug}_Brief.ldoc`,
      heading: `${title} · ${domainTag} Brief`,
      lines: [
        `Scope: organize ${title.toLowerCase()} with clear milestones, owners, and shared memory.`,
        `Execution: keep written specs, live spreadsheets, and deck slides synced from one prompt.`,
        `${horizon} target: hit ${seededPercent(seed, 2, 72, 94)}% milestone completion on budget.`,
      ],
    },
    sheets: {
      fileName: `${slug}_Model.lsht`,
      columns: ["Item", "Budget", "Status"],
      rows: [
        ["Core setup", fmtMoney(currency, c1), "Ready"],
        ["Operations", fmtMoney(currency, c2), "Active"],
        ["Rollout", fmtMoney(currency, c3), "68%"],
        [`${horizon} goal`, fmtMoney(currency, targetRev), "+24%"],
      ],
      formulaNote: "=SUM(B2:B4) · linked to Slide 02",
      chartBars,
    },
    slides: {
      fileName: `${slug}_Deck.lsld`,
      deckTitle: `${title} · Executive Deck`,
      cards: [
        { indexLabel: "01 / 03", title: "Concept & goals", caption: "Synced from Looma Docs" },
        {
          indexLabel: "02 / 03",
          title: "Budget breakdown",
          caption: "Live B2:C5 range from Sheets",
        },
        { indexLabel: "03 / 03", title: `${horizon} roadmap`, caption: "Action items & timeline" },
      ],
    },
  };
}

function sanitizeText(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim().replace(/\s+/g, " ");
  if (!trimmed) return fallback;
  return trimmed.length > maxLen ? `${trimmed.slice(0, maxLen - 1).trimEnd()}…` : trimmed;
}

function ensureExtension(
  name: unknown,
  ext: ".ldoc" | ".lsht" | ".lsld",
  fallback: string
): string {
  const base = sanitizeText(name, fallback, 34).replace(/\.[^.]+$/, "");
  const clean = base.replace(/[^a-zA-Z0-9_-]/g, "_").replace(/_+/g, "_");
  return `${clean || fallback.replace(ext, "")}${ext}`;
}

/**
 * Strictly validates and normalizes AI-generated JSON against `HeroScriptedExample`,
 * filling any missing or malformed fields from the semantic local synthesizer.
 */
export function validateAndNormalizeWeave(
  candidate: unknown,
  rawPrompt: string,
  locale?: Locale
): HeroScriptedExample {
  const fallback = synthesizeHeroUniverse(rawPrompt, locale);
  if (!candidate || typeof candidate !== "object") return fallback;
  const obj = candidate as Record<string, unknown>;
  const rawDocs = (obj.docs && typeof obj.docs === "object" ? obj.docs : {}) as Record<
    string,
    unknown
  >;
  const rawSheets = (obj.sheets && typeof obj.sheets === "object" ? obj.sheets : {}) as Record<
    string,
    unknown
  >;
  const rawSlides = (obj.slides && typeof obj.slides === "object" ? obj.slides : {}) as Record<
    string,
    unknown
  >;

  const rawLines = Array.isArray(rawDocs.lines) ? rawDocs.lines : [];
  const lines = [0, 1, 2].map((i) => sanitizeText(rawLines[i], fallback.docs.lines[i], 130));

  const rawCols = Array.isArray(rawSheets.columns) ? rawSheets.columns : [];
  const columns: [string, string, string] = [
    sanitizeText(rawCols[0], fallback.sheets.columns[0], 18),
    sanitizeText(rawCols[1], fallback.sheets.columns[1], 18),
    sanitizeText(rawCols[2], fallback.sheets.columns[2], 18),
  ];

  const rawRows = Array.isArray(rawSheets.rows) ? rawSheets.rows : [];
  const rows: Array<[string, string, string]> = [0, 1, 2, 3].map((i) => {
    const r = Array.isArray(rawRows[i]) ? rawRows[i] : [];
    const fb = fallback.sheets.rows[i];
    return [
      sanitizeText(r[0], fb[0], 26),
      sanitizeText(r[1], fb[1], 16),
      sanitizeText(r[2], fb[2], 14),
    ];
  });

  const rawBars = Array.isArray(rawSheets.chartBars) ? rawSheets.chartBars : [];
  const chartBars = [0, 1, 2, 3].map((i) => {
    const b = (rawBars[i] && typeof rawBars[i] === "object" ? rawBars[i] : {}) as Record<
      string,
      unknown
    >;
    const fb = fallback.sheets.chartBars[i];
    const num =
      typeof b.value === "number" && Number.isFinite(b.value) ? Math.round(b.value) : fb.value;
    return {
      label: sanitizeText(b.label, fb.label, 10),
      value: Math.max(12, Math.min(100, num)),
    };
  });

  const rawCards = Array.isArray(rawSlides.cards) ? rawSlides.cards : [];
  const cards = [0, 1, 2].map((i) => {
    const c = (rawCards[i] && typeof rawCards[i] === "object" ? rawCards[i] : {}) as Record<
      string,
      unknown
    >;
    const fb = fallback.slides.cards[i];
    return {
      indexLabel: `0${i + 1} / 03`,
      title: sanitizeText(c.title, fb.title, 42),
      caption: sanitizeText(c.caption, fb.caption, 56),
    };
  });

  return {
    id: "ai-live",
    chipLabel: fallback.chipLabel,
    promptText: rawPrompt.trim(),
    generatedMode: "ai",
    docs: {
      fileName: ensureExtension(rawDocs.fileName, ".ldoc", fallback.docs.fileName),
      heading: sanitizeText(rawDocs.heading, fallback.docs.heading, 64),
      lines,
    },
    sheets: {
      fileName: ensureExtension(rawSheets.fileName, ".lsht", fallback.sheets.fileName),
      columns,
      rows,
      formulaNote: sanitizeText(rawSheets.formulaNote, fallback.sheets.formulaNote, 48),
      chartBars,
    },
    slides: {
      fileName: ensureExtension(rawSlides.fileName, ".lsld", fallback.slides.fileName),
      deckTitle: sanitizeText(rawSlides.deckTitle, fallback.slides.deckTitle, 56),
      cards,
    },
  };
}
