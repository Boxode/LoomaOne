import type { PressKitCopy } from "./copy.types";

export const PRESS_KIT_ES: PressKitCopy = {
  header: {
    telemetry: "ACTIVOS_DE_MARCA // PRESS KIT v1.0",
    eyebrow: "01 // PRESS KIT Y GUÍA DE MARCA",
    headline: "Todo lo que necesitas para contar la historia de Looma.",
    accent: "historia de Looma.",
    lead: "Logotipos oficiales, paleta de color, tipografías y descripciones listas para publicar, con reglas claras para usarlos. Pensado para periodistas, creadores, socios y cualquier persona que escriba sobre Looma One.",
    meta: [
      { label: "Versión", value: "1.0 · Diciembre 2026" },
      { label: "Contenido", value: "8 logotipos · 11 colores · 3 tipografías" },
      { label: "Formatos", value: "SVG · PNG · JSON · CSS" },
    ],
    downloadAll: "Descargar kit completo (.zip)",
    downloadAllNote: "Logotipos, paleta, tokens y descripciones",
    contact: "Consultas de prensa",
    back: "Volver a Looma One",
  },
  nav: [
    { id: "about", label: "Acerca de" },
    { id: "logos", label: "Logotipos" },
    { id: "usage", label: "Uso" },
    { id: "color", label: "Color" },
    { id: "type", label: "Tipografía" },
    { id: "voice", label: "Voz" },
    { id: "contact", label: "Contacto" },
  ],
  about: {
    code: "01 // ACERCA DE LOOMA ONE",
    title: "Descripción y datos clave",
    description:
      "Copia cualquier descripción tal cual. Elige la longitud que se ajuste a tu nota y conserva los nombres de producto exactamente como están escritos.",
    tabs: { short: "Corta", medium: "Media", long: "Larga" },
    words: "palabras",
    copy: "Copiar texto",
    copied: "Copiado",
    factsTitle: "Datos rápidos",
    facts: [
      { label: "Empresa / producto", value: "Looma One" },
      { label: "Categoría", value: "Suite de productividad nativa de IA" },
      { label: "Lema", value: "Docs, Sheets y Slides. Una sola memoria." },
      { label: "Apps", value: "Looma Docs · Looma Sheets · Looma Slides · Looma PDF" },
      { label: "Plataformas", value: "Web · Windows 10/11 (64 bits)" },
      { label: "Stack de escritorio", value: "Rust + Tauri v2 (sin Electron)" },
      { label: "Formatos de archivo", value: ".docx · .xlsx · .pptx · .pdf · .csv" },
      { label: "Opciones de IA", value: "IA local · BYOK y MCP · Créditos Looma en la nube" },
      { label: "Precio", value: "Suite base gratis para siempre · créditos en la nube opcionales" },
      { label: "Idiomas", value: "Inglés · Español (México)" },
      { label: "Sitio web", value: "getlooma.one" },
    ],
    pillarsTitle: "Mensajes clave",
    pillars: [
      {
        title: "Una sola memoria compartida",
        detail:
          "Docs, Sheets, Slides y PDF comparten un contexto vivo: un cambio hecho una vez aparece donde importa.",
      },
      {
        title: "Tú tienes el control",
        detail:
          "Elige IA local, tus propias llaves o créditos administrados. El contenido de los clientes nunca entrena modelos públicos.",
      },
      {
        title: "Rápida, sin conexión, abierta",
        detail:
          "Una app de escritorio hecha en Rust que arranca al instante y funciona sin conexión, con formatos abiertos de entrada y salida.",
      },
    ],
  },
  logos: {
    code: "02 // BIBLIOTECA DE LOGOTIPOS",
    title: "Logotipos e iconos de producto",
    description:
      "Cada marca oficial en vector y ráster. Previsualiza cada una sobre los fondos para los que fue diseñada y descarga el formato que necesites.",
    backdrops: { void: "Void", paper: "Papel" },
    backdropLabel: "Fondo de vista previa",
    download: { svg: "SVG", png: "PNG 1024", png2: "PNG 256" },
    kinds: { symbol: "Símbolo", app: "Icono de producto" },
    licenseNote:
      "Los logotipos pueden usarse para referirse a Looma One y sus apps en contextos editoriales, de reseña y de socios, siguiendo las reglas de uso. No los uses para sugerir respaldo.",
  },
  usage: {
    code: "03 // USO DEL LOGOTIPO",
    title: "Cómo usar las marcas correctamente",
    description:
      "Una marca consistente genera reconocimiento. Estas reglas mantienen el símbolo de Looma legible e inconfundible.",
    clearSpace: {
      title: "Espacio libre",
      body: "Deja un margen de al menos un cuarto del ancho de la marca en cada lado. Nada (texto, bordes u otros logotipos) debe entrar en esa zona.",
      label: "¼ × ancho",
    },
    minSize: {
      title: "Tamaño mínimo",
      body: "Por debajo de estos tamaños se pierde el detalle fino de las cintas y la estrella. Usa la Looma Star de un solo color cuando necesites ir más pequeño.",
      digital: "Digital",
      print: "Impreso",
      app: "Iconos de app",
    },
    dosTitle: "Sí",
    dos: [
      {
        id: "void",
        title: "Colócalo sobre Cosmic Void",
        detail: "Las marcas a todo color están diseñadas para el lienzo oscuro (#05060A).",
      },
      {
        id: "paper",
        title: "Usa la estrella Ink sobre claro",
        detail: "Sobre Archival Paper o blanco, cambia a la versión Ink de un solo color.",
      },
      {
        id: "space",
        title: "Respeta el espacio libre",
        detail: "Deja libre un cuarto del ancho de la marca en los cuatro lados.",
      },
      {
        id: "size",
        title: "Escala proporcionalmente",
        detail: "Bloquea la proporción. Redimensiona desde una esquina, nunca desde un borde.",
      },
    ],
    dontsTitle: "No",
    donts: [
      {
        id: "stretch",
        title: "Estirar o aplastar",
        detail: "Nunca distorsiones las proporciones.",
      },
      { id: "rotate", title: "Rotar o inclinar", detail: "La marca siempre va derecha." },
      {
        id: "recolor",
        title: "Cambiar el color",
        detail: "No alteres tonos, degradados ni opacidad.",
      },
      {
        id: "effects",
        title: "Añadir efectos",
        detail: "Sin sombras, resplandores, biseles ni desenfoques.",
      },
      {
        id: "busy",
        title: "Ponerlo sobre imágenes cargadas",
        detail: "Evita fotos o patrones que compitan con la marca.",
      },
      { id: "crop", title: "Recortar o cortar", detail: "La marca completa debe verse siempre." },
      {
        id: "contrast",
        title: "Usar bajo contraste",
        detail: "No la pongas sobre colores de tono similar.",
      },
      {
        id: "outline",
        title: "Delinear o enmarcar",
        detail: "Sin trazos, marcos ni contenedores alrededor.",
      },
    ],
    naming: {
      title: "Cómo escribir el nombre",
      body: "Looma One son dos palabras con mayúscula inicial. Los productos conservan el prefijo Looma y el nombre de la app con mayúscula.",
      correctLabel: "Correcto",
      incorrectLabel: "Incorrecto",
      correct: [
        "Looma One",
        "Looma Docs",
        "Looma Sheets",
        "Looma Slides",
        "Looma PDF",
        "Memoria IA Compartida",
      ],
      incorrect: [
        "LoomaOne",
        "Looma one",
        "LOOMA",
        "Loomadocs",
        "Looma-Sheets",
        "memoria ia compartida",
      ],
    },
  },
  color: {
    code: "04 // COLOR",
    title: "Una paleta de luz emitida",
    description:
      "El color se comporta como luz emitida sobre un vacío cósmico profundo. Los neutros sostienen la interfaz; Starlight y las cuatro firmas de app son los únicos acentos.",
    groups: {
      foundation: "Base",
      starlight: "Acento distintivo",
      apps: "Firmas de app",
    },
    copyHint: "Clic para copiar HEX",
    copiedHint: "Copiado",
    gradientsTitle: "Degradados de las firmas de app",
    contrastTitle: "Combinaciones accesibles",
    contrastBody:
      "Las relaciones de contraste se calculan en vivo según WCAG 2.2. Usa solo pares que cumplan AA para texto de cuerpo.",
    contrastCols: { pair: "Combinación", ratio: "Relación", level: "WCAG" },
    balanceTitle: "Balance de color",
    balanceBody: "Proporción aproximada de cada color en una composición típica.",
    balance: [
      { label: "Cosmic Void y superficies elevadas", pct: 68, hex: "#05060A" },
      { label: "Texto Signal White y Mist", pct: 22, hex: "#EDEFF5" },
      { label: "Firma de app (por página)", pct: 8, hex: "#22D3EE" },
      { label: "Starlight", pct: 2, hex: "#FFF4E0" },
    ],
    rules: [
      "Nunca uses negro puro (#000000) ni blanco puro (#FFFFFF).",
      "Usa una sola firma de app por vista; no mezcles las cuatro en una composición salvo en el lockup de la suite.",
      "Starlight marca lo único que quieres destacar. Si todo brilla, nada brilla.",
    ],
  },
  type: {
    code: "05 // TIPOGRAFÍA",
    title: "Tres voces, un sistema",
    description:
      "Una serif editorial para las ideas, una grotesca precisa para leer y una mono técnica para datos y etiquetas. Las tres son de código abierto (SIL OFL 1.1) y gratuitas para uso comercial.",
    families: [
      {
        id: "serif",
        name: "Instrument Serif",
        role: "Display y titulares",
        designer: "Rodrigo Fuenzalida · Jordan Egstad",
        license: "SIL OFL 1.1",
        sample: "Docs, Sheets y Slides. Una sola memoria.",
        usage:
          "Titulares y citas destacadas a partir de 32 px. Usa la cursiva para la única palabra de acento de un titular, en Starlight o en una firma de app.",
        weights: "Regular · Cursiva",
        href: "https://fonts.google.com/specimen/Instrument+Serif",
        get: "Obtener en Google Fonts",
      },
      {
        id: "sans",
        name: "Geist",
        role: "Interfaz y cuerpo",
        designer: "Vercel · Basement Studio",
        license: "SIL OFL 1.1",
        sample: "La Memoria IA Compartida mantiene cada archivo de acuerdo.",
        usage:
          "Todo el texto de interfaz, párrafos y botones. Cuerpo de 15–17 px con interlineado de 1.6–1.75; peso medio para énfasis.",
        weights: "Light 300 → Black 900",
        href: "https://fonts.google.com/specimen/Geist",
        get: "Obtener en Google Fonts",
      },
      {
        id: "mono",
        name: "JetBrains Mono",
        role: "Etiquetas y telemetría",
        designer: "JetBrains",
        license: "SIL OFL 1.1",
        sample: "T+00:24 · SHEETS [C2:C5] ──▶ NÚCLEO",
        usage:
          "Antetítulos, metadatos, código y datos. En tamaño pequeño, mayúsculas y con espaciado de 0.12–0.18em. Nunca para párrafos.",
        weights: "Regular 400 → ExtraBold 800",
        href: "https://fonts.google.com/specimen/JetBrains+Mono",
        get: "Obtener en Google Fonts",
      },
    ],
    alphabet:
      "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Ññ Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789",
    hierarchyTitle: "Jerarquía tipográfica",
    hierarchy: [
      {
        label: "Display",
        spec: "Instrument Serif · 60/58 · −0.02em",
        sample: "Noticias desde el núcleo",
        kind: "display",
      },
      {
        label: "Encabezado",
        spec: "Instrument Serif · 36/38 · −0.015em",
        sample: "Compartido por diseño",
        kind: "h2",
      },
      {
        label: "Cuerpo",
        spec: "Geist · 16/28 · Regular",
        sample: "Cambia un número en Looma Sheets y míralo viajar hacia Slides y Docs.",
        kind: "body",
      },
      {
        label: "Etiqueta",
        spec: "JetBrains Mono · 10/14 · +0.16em · Mayúsculas",
        sample: "Telemetría // Sector Looma-01",
        kind: "label",
      },
    ],
    rulesTitle: "Reglas tipográficas",
    do: [
      "Combina un titular serif con una bajada en Geist y una etiqueta mono.",
      "Pon en cursiva una palabra de acento por titular, nunca una línea completa.",
      "Mantén el cuerpo alineado a la izquierda con una medida de 56–68 caracteres.",
    ],
    dont: [
      "Componer párrafos en JetBrains Mono o Instrument Serif.",
      "Usar negritas o cursivas sintéticas en cualquier familia.",
      "Sustituir fuentes; recurre a serif, sans o mono del sistema solo si es necesario.",
    ],
    doLabel: "Sí",
    dontLabel: "No",
  },
  voice: {
    code: "06 // VOZ Y TONO",
    title: "Cómo suena Looma",
    description:
      "Clara, precisa y serena: la confianza de un instrumento, no el volumen de un anuncio.",
    traits: [
      { title: "Precisa", detail: "Cifras y sustantivos concretos antes que adjetivos." },
      {
        title: "Serena",
        detail: "Sin exageraciones, sin signos de exclamación, sin superlativos.",
      },
      { title: "Directa", detail: "Explica la IA con palabras cotidianas, sin jerga." },
      { title: "Honesta", detail: "Di lo que hace y lo que no. Nombra los límites." },
    ],
    sayLabel: "Decimos",
    avoidLabel: "Evitamos",
    say: [
      "“La Memoria IA Compartida mantiene tus archivos de acuerdo.”",
      "“Los créditos solo se gastan en generación en la nube.”",
    ],
    avoid: [
      "“¡Revolucionaria IA que lo cambia todo!!!”",
      "“Libera una productividad sin límites.”",
    ],
  },
  contact: {
    code: "07 // CONTACTO Y TÉRMINOS",
    title: "Consultas de prensa",
    body: "Para entrevistas, material adicional, acceso anticipado o verificación de datos, escribe directamente al equipo en Discord.",
    cta: "Contactar en Discord",
    terms: [
      "Usa los activos para informar, reseñar o hacer referencia a Looma One y sus apps.",
      "No modifiques las marcas ni las uses de forma que sugiera respaldo o alianza sin un acuerdo por escrito.",
      "Las tipografías de terceros están licenciadas bajo SIL OFL 1.1 por sus respectivos autores.",
    ],
    imagery: {
      title: "Imagen de vista previa social",
      body: "Vista previa Open Graph oficial, lista para artículos y publicaciones sociales.",
      download: "Descargar PNG",
    },
  },
};
