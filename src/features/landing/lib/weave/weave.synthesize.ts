import type { HeroScriptedExample, Locale } from "../../content";
import {
  buildContext,
  capitalizeWord,
  fmtMoney,
  hashSeed,
  makeBars,
  seededPercent,
} from "./weave.analysis";
import type { TopicContext } from "./weave.types";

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
