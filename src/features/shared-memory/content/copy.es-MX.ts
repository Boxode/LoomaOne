import type { SharedMemoryCopy } from "./copy.types";

export const SHARED_MEMORY_ES: SharedMemoryCopy = {
  header: {
    back: "Volver a Looma Docs",
    telemetry: "MEMORIA IA · LOOMA DOCS",
    eyebrow: "MEMORIA COMPARTIDA DE IA",
    headline: "La IA recuerda tu documento para que no empieces de cero.",
    accent: "no empieces de cero",
    lead: "Cada documento de Looma Docs tiene su propia memoria: de qué trata, el tono que prefieres y lo que has hecho con la IA. Así las sugerencias siguen el hilo de tu trabajo, y todo se guarda en tu equipo.",
    meta: [
      { label: "Disponible hoy", value: "Looma Docs · memoria por documento" },
      { label: "Dónde se guarda", value: "En tu equipo" },
      { label: "Entre apps", value: "Próximamente en Looma One" },
    ],
    primaryCta: "Descargar Looma Docs",
    secondaryCta: "Conocer Looma Docs",
  },
  what: {
    eyebrow: "QUÉ ES",
    title: "Un asistente que no olvida de qué trata tu documento.",
    paragraphs: [
      "La mayoría de los asistentes de IA empiezan cada conversación desde cero: tienes que volver a explicar de qué trata el documento, para quién es y cómo quieres que suene.",
      "En Looma Docs esa información se queda guardada junto al documento. Cada vez que pides una sugerencia, continuar el texto o mejorar la coherencia, la IA recibe ese contexto automáticamente.",
      "Es una memoria por documento: lo que recuerda de un informe no se mezcla con lo que recuerda de una carta.",
    ],
  },
  panel: {
    header: "IA · Looma Docs",
    title: "Memoria del documento activo",
    docsCount: "3 doc(s) recordados",
    docTitle: "Propuesta_renovacion.docx",
    editsLabel: "Ediciones recordadas: 8",
    goalPlaceholder: "Contexto / objetivo del documento",
    goalValue: "Propuesta para renovar el contrato de soporte con el cliente.",
    tonePlaceholder: "Tono / estilo",
    toneValue: "Formal y directo.",
    caption: "Así se ve en el panel de IA de Looma Docs.",
  },
  remembers: {
    eyebrow: "QUÉ RECUERDA",
    title: "Cinco cosas, guardadas por documento.",
    items: [
      {
        title: "Objetivo del documento",
        description:
          "Una frase sobre de qué trata y para qué es. La escribes una vez y se recuerda siempre.",
        detail: "Lo escribes tú",
      },
      {
        title: "Tono y estilo",
        description: "Cómo quieres que suene: ejecutivo, técnico, formal, cercano…",
        detail: "Lo escribes tú",
      },
      {
        title: "Ediciones recientes",
        description:
          "Lo último que cambiaste en el documento, también lo que insertó la IA, para que entienda en qué estás.",
        detail: "Últimas 8",
      },
      {
        title: "Sugerencias aceptadas",
        description: "Las sugerencias que aceptaste, como pista de lo que te gusta.",
        detail: "Últimas 4",
      },
      {
        title: "Conversación con el asistente",
        description: "El historial del chat de ese documento, para retomar donde lo dejaste.",
        detail: "Se puede borrar",
      },
    ],
    mcpNote:
      "Si conectas un servidor MCP, sus datos se añaden en el momento de cada petición, pero no se guardan en la memoria.",
  },
  how: {
    eyebrow: "CÓMO FUNCIONA",
    title: "De tu documento a una sugerencia, en cuatro pasos.",
    steps: [
      { title: "Escribes", description: "Trabajas en tu documento como siempre." },
      {
        title: "Se carga la memoria",
        description: "Looma Docs recupera desde tu equipo la memoria de ese documento.",
      },
      {
        title: "La IA recibe el contexto",
        description: "El texto y su memoria se envían juntos al modelo que elegiste.",
      },
      {
        title: "Recibes la sugerencia",
        description: "Sigue tu objetivo y tu tono. Si la aceptas, también se recuerda.",
      },
    ],
  },
  compare: {
    eyebrow: "EJEMPLO",
    title: "La misma petición, con y sin memoria.",
    note: "Ejemplo ilustrativo. Las respuestas reales dependen del modelo que uses.",
    action: "Continuar texto",
    documentText: "Gracias por la reunión del martes. Como acordamos,",
    withoutLabel: "Sin memoria",
    withLabel: "Con memoria",
    withoutText:
      " te comparto algunas ideas generales sobre lo que platicamos y quedo atento a tus comentarios.",
    withText:
      " le envío la propuesta de renovación del contrato de soporte, con el alcance, los plazos y la inversión para el próximo año.",
    memoryChips: ["Objetivo: renovar el contrato de soporte", "Tono: formal y directo"],
    withoutHint: "La IA solo ve el texto: responde de forma genérica.",
  },
  privacy: {
    eyebrow: "PRIVACIDAD Y CONTROL",
    title: "Tu memoria vive en tu equipo.",
    points: [
      {
        title: "Se guarda localmente",
        description:
          "La memoria se guarda en un archivo dentro de la carpeta de datos de Looma Docs. Sin telemetría y sin copia en la nube.",
      },
      {
        title: "Solo sale cuando usas la IA",
        description:
          "Al pedir una acción de IA, la memoria viaja con el texto al proveedor que configuraste. Con un modelo local (Windows), no sale de tu equipo.",
      },
      {
        title: "Tú decides qué recuerda",
        description:
          "Cambia el objetivo y el tono cuando quieras, y borra la conversación del documento en cualquier momento.",
      },
      {
        title: "Separada por documento",
        description:
          "Cada archivo tiene su propia memoria. Si lo mueves o lo renombras, Looma Docs lo trata como un documento nuevo.",
      },
    ],
  },
  roadmap: {
    eyebrow: "HACIA DÓNDE VA",
    title: "Una sola memoria para toda la suite.",
    lead: "Hoy la memoria vive dentro de cada documento de Looma Docs. El siguiente paso es que Looma Sheets, Looma Slides y Looma PDF compartan ese mismo contexto: cambiar una cifra en una hoja y que el informe y la presentación lo sepan, sin copiar y pegar.",
    apps: [
      { name: "Looma Docs", status: "Disponible", available: true, note: "Memoria por documento" },
      {
        name: "Looma Sheets",
        status: "Próximamente",
        available: false,
        note: "Compartirá cifras y tablas",
      },
      {
        name: "Looma Slides",
        status: "Próximamente",
        available: false,
        note: "Usará el mismo contexto",
      },
      {
        name: "Looma PDF",
        status: "Próximamente",
        available: false,
        note: "Se sumará a la memoria",
      },
    ],
    demoLabel: "Ver la demostración del concepto",
  },
  faq: {
    eyebrow: "PREGUNTAS FRECUENTES",
    title: "Lo que conviene saber.",
    items: [
      {
        question: "¿Tengo que configurar algo?",
        answer:
          "Solo necesitas la IA activada, con tu propia clave de API o con un modelo local. La memoria se crea sola al usar la IA en un documento; el objetivo y el tono son opcionales.",
      },
      {
        question: "¿Mi memoria se sube a la nube?",
        answer:
          "No. Se guarda en tu equipo. Solo se envía al proveedor de IA que configuraste, y únicamente cuando le pides algo.",
      },
      {
        question: "¿Funciona sin conexión?",
        answer:
          "Sí, con el modelo local, disponible por ahora solo en Windows. Con un proveedor en la nube necesitas conexión para recibir sugerencias.",
      },
      {
        question: "¿Puedo usar Looma Docs sin la memoria?",
        answer:
          "Sí. La memoria solo se usa cuando pides algo a la IA. Si desactivas la IA, Looma Docs funciona como un procesador de textos normal.",
      },
    ],
  },
  cta: {
    eyebrow: "MEMORIA POR DOCUMENTO · INCLUIDA",
    title: "Pruébalo en tu próximo documento.",
    accent: "próximo documento",
    subtitle: "La memoria viene incluida en Looma Docs: activa la IA y empieza a escribir.",
    code: "MEMORY_01 / DESCARGA",
    ledger: [
      { label: "Plataformas", value: "Windows · macOS · Linux" },
      { label: "Licencia", value: "Código abierto · Apache 2.0" },
      { label: "Memoria", value: "Incluida · en tu equipo" },
    ],
    primary: "Descargar Looma Docs",
    secondary: "Ver todas las funciones",
  },
};
