import type { AppPageSlug } from "./apps";

export type RequirementsLocale = "en" | "es-MX";
type Bilingual<T = string> = Record<RequirementsLocale, T>;

export interface RequirementRow {
  label: string;
  minimum: string;
  recommended: string;
}

export interface RequirementGroup {
  id: "app" | "ai" | "mcp" | "files";
  title: string;
  description: string;
  rows: RequirementRow[];
}

export interface OsLines {
  windows: string;
  macos: string;
  linux: string;
}

export interface QuickProfile {
  value: string;
  label: string;
  detail: string;
}

export interface SystemRequirements {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  columns: { item: string; minimum: string; recommended: string };
  quick: QuickProfile[];
  os: { label: string; minimum: OsLines; recommended: OsLines };
  groups: RequirementGroup[];
  yourSystem: string;
  footnote: string;
}

const OS_MIN: Bilingual<OsLines> = {
  "en": {
    windows: "Windows 10 (64-bit) with WebView2 (preinstalled on Windows 11)",
    macos: "macOS 13.3 Ventura · Apple Silicon or Intel",
    linux: "64-bit Linux · glibc 2.35+ · WebKitGTK 4.1",
  },
  "es-MX": {
    windows: "Windows 10 (64 bits) con WebView2 (ya incluido en Windows 11)",
    macos: "macOS 13.3 Ventura · Apple Silicon o Intel",
    linux: "Linux de 64 bits · glibc 2.35+ · WebKitGTK 4.1",
  },
};

const OS_REC: Bilingual<OsLines> = {
  "en": {
    windows: "Windows 11 (64-bit), fully updated",
    macos: "macOS 14 Sonoma or later · Apple Silicon",
    linux: "Ubuntu 22.04+ / Debian 12+ / Fedora 38+",
  },
  "es-MX": {
    windows: "Windows 11 (64 bits), actualizado",
    macos: "macOS 14 Sonoma o superior · Apple Silicon",
    linux: "Ubuntu 22.04+ / Debian 12+ / Fedora 38+",
  },
};

/** What "your files" means per app, the one row that differs between pages. */
const FILES_ROW: Record<AppPageSlug, Bilingual<RequirementRow>> = {
  docs: {
    "en": {
      label: "Document size",
      minimum: "Up to ~100 pages, a few images",
      recommended: "300+ pages with embedded images and tracked changes",
    },
    "es-MX": {
      label: "Tamaño del documento",
      minimum: "Hasta ~100 páginas y pocas imágenes",
      recommended: "300+ páginas con imágenes incrustadas y cambios controlados",
    },
  },
  sheets: {
    "en": {
      label: "Workbook size",
      minimum: "Up to ~50,000 rows per sheet",
      recommended: "1,000,000 rows, large formula chains and pivot tables",
    },
    "es-MX": {
      label: "Tamaño del libro",
      minimum: "Hasta ~50,000 filas por hoja",
      recommended: "1,000,000 de filas, cadenas largas de fórmulas y tablas dinámicas",
    },
  },
  slides: {
    "en": {
      label: "Deck size",
      minimum: "Up to ~50 slides, standard images",
      recommended: "200+ slides with high-resolution images and embedded media",
    },
    "es-MX": {
      label: "Tamaño de la presentación",
      minimum: "Hasta ~50 láminas con imágenes estándar",
      recommended: "200+ láminas con imágenes de alta resolución y multimedia",
    },
  },
  pdf: {
    "en": {
      label: "PDF size",
      minimum: "Up to ~200 pages, text-based",
      recommended: "1,000+ pages and scanned files with OCR",
    },
    "es-MX": {
      label: "Tamaño del PDF",
      minimum: "Hasta ~200 páginas con texto",
      recommended: "1,000+ páginas y archivos escaneados con OCR",
    },
  },
  desktop: {
    "en": {
      label: "Open files",
      minimum: "One or two files at a time",
      recommended: "Docs, Sheets, Slides and PDF open together",
    },
    "es-MX": {
      label: "Archivos abiertos",
      minimum: "Uno o dos archivos a la vez",
      recommended: "Docs, Sheets, Slides y PDF abiertos a la vez",
    },
  },
};

const COPY: Bilingual<Omit<SystemRequirements, "os" | "groups"> & { groups: RequirementGroup[] }> =
  {
    "en": {
      eyebrow: "SYSTEM // REQUIREMENTS",
      title: "Runs on the PC you already have.",
      titleAccent: "you already have.",
      description:
        "The minimum gets you editing, offline and fast. The recommended specs are for local AI models, MCP servers and large files. Cloud and BYOK AI need no extra hardware.",
      columns: { item: "Component", minimum: "Minimum", recommended: "Recommended" },
      quick: [
        { value: "4 GB", label: "Minimum", detail: "Editing, offline, cloud or BYOK AI" },
        { value: "8 GB", label: "Recommended", detail: "Comfortable day-to-day with MCP servers" },
        {
          value: "16 GB+",
          label: "Local AI",
          detail: "Run 7B-class language models on your own machine",
        },
      ],
      groups: [
        {
          id: "app",
          title: "The app",
          description: "Native Rust and Tauri v2 shell, no bundled browser engine.",
          rows: [
            {
              label: "Processor",
              minimum: "64-bit dual-core, 2 GHz (x86_64 or ARM64)",
              recommended:
                "Quad-core or better, 3 GHz+ (Apple M-series, Ryzen 5 / Core i5 or newer)",
            },
            {
              label: "Memory (RAM)",
              minimum: "4 GB",
              recommended: "8 GB",
            },
            {
              label: "Storage",
              minimum: "500 MB free",
              recommended: "SSD with 2 GB+ free for projects and cache",
            },
            {
              label: "Graphics & display",
              minimum: "Integrated graphics · 1280 × 720",
              recommended: "GPU-accelerated rendering · 1920 × 1080 or higher",
            },
            {
              label: "Internet",
              minimum: "Not required to edit; needed to install and update",
              recommended: "Broadband for updates, sync and cloud AI",
            },
          ],
        },
        {
          id: "ai",
          title: "AI models",
          description: "Choose where AI runs. Only local models need extra hardware.",
          rows: [
            {
              label: "Cloud credits & BYOK",
              minimum: "Internet connection · no extra hardware",
              recommended:
                "Stable broadband · your own API key for Gemini, Claude, OpenAI, Grok or FAL",
            },
            {
              label: "Local AI · memory",
              minimum: "8 GB RAM · small ~3B models (about 2 GB loaded)",
              recommended: "16 GB RAM for 7B models (about 5 GB loaded) · 32 GB for 13-14B models",
            },
            {
              label: "Local AI · compute",
              minimum: "Any 64-bit CPU; AVX2 makes CPU-only responses noticeably faster",
              recommended: "Apple Silicon, or a dedicated GPU with 8 GB+ VRAM",
            },
            {
              label: "Local AI · model storage",
              minimum: "2-5 GB free per model (3B to 7B, 4-bit)",
              recommended: "20 GB+ free on an SSD (a 14B model is about 9 GB)",
            },
          ],
        },
        {
          id: "mcp",
          title: "MCP servers",
          description: "Connect your own tools. Servers run as separate processes on your PC.",
          rows: [
            {
              label: "Runtime",
              minimum:
                "Remote (HTTP) servers need none; local (stdio) servers need their own runtime, such as Node.js or Python",
              recommended: "Node.js LTS and Python 3 installed for most community servers",
            },
            {
              label: "Memory per server",
              minimum: "Each server is its own process; usage varies by server",
              recommended: "Leave RAM headroom for every server you keep running",
            },
            {
              label: "Connectivity",
              minimum: "Local servers work offline",
              recommended: "Broadband for remote servers (HTTPS)",
            },
          ],
        },
      ],
      yourSystem: "Your system",
      footnote:
        "Provisional figures. Local AI sizes follow published 4-bit model sizes plus runtime overhead; the app, file and MCP figures are estimates until release benchmarks are published. Real performance depends on the model, its quantization and your files.",
    },
    "es-MX": {
      eyebrow: "SISTEMA // REQUISITOS",
      title: "Funciona en la PC que ya tienes.",
      titleAccent: "que ya tienes.",
      description:
        "El mínimo te permite editar, sin conexión y con rapidez. Las especificaciones recomendadas son para modelos de IA locales, servidores MCP y archivos grandes. La IA en la nube y BYOK no requieren hardware adicional.",
      columns: { item: "Componente", minimum: "Mínimo", recommended: "Recomendado" },
      quick: [
        { value: "4 GB", label: "Mínimo", detail: "Edición, sin conexión, IA en la nube o BYOK" },
        { value: "8 GB", label: "Recomendado", detail: "Uso diario cómodo con servidores MCP" },
        {
          value: "16 GB+",
          label: "IA local",
          detail: "Ejecuta modelos de lenguaje de 7B en tu equipo",
        },
      ],
      groups: [
        {
          id: "app",
          title: "La app",
          description: "Shell nativo en Rust y Tauri v2, sin motor de navegador propio.",
          rows: [
            {
              label: "Procesador",
              minimum: "64 bits de doble núcleo, 2 GHz (x86_64 o ARM64)",
              recommended:
                "Cuatro núcleos o más, 3 GHz+ (Apple serie M, Ryzen 5 / Core i5 o superior)",
            },
            { label: "Memoria (RAM)", minimum: "4 GB", recommended: "8 GB" },
            {
              label: "Almacenamiento",
              minimum: "500 MB libres",
              recommended: "SSD con 2 GB+ libres para proyectos y caché",
            },
            {
              label: "Gráficos y pantalla",
              minimum: "Gráficos integrados · 1280 × 720",
              recommended: "Renderizado acelerado por GPU · 1920 × 1080 o superior",
            },
            {
              label: "Internet",
              minimum: "No se requiere para editar; sí para instalar y actualizar",
              recommended: "Banda ancha para actualizaciones, sincronización e IA en la nube",
            },
          ],
        },
        {
          id: "ai",
          title: "Modelos de IA",
          description:
            "Elige dónde corre la IA. Solo los modelos locales necesitan hardware extra.",
          rows: [
            {
              label: "Créditos en la nube y BYOK",
              minimum: "Conexión a internet · sin hardware adicional",
              recommended:
                "Banda ancha estable · tu propia llave de API de Gemini, Claude, OpenAI, Grok o FAL",
            },
            {
              label: "IA local · memoria",
              minimum: "8 GB de RAM · modelos pequeños de ~3B (unos 2 GB cargados)",
              recommended:
                "16 GB de RAM para modelos de 7B (unos 5 GB cargados) · 32 GB para modelos de 13-14B",
            },
            {
              label: "IA local · cómputo",
              minimum:
                "Cualquier CPU de 64 bits; AVX2 acelera notablemente las respuestas solo con CPU",
              recommended: "Apple Silicon, o una GPU dedicada con 8 GB+ de VRAM",
            },
            {
              label: "IA local · almacenamiento",
              minimum: "2-5 GB libres por modelo (3B a 7B, 4 bits)",
              recommended: "20 GB+ libres en un SSD (un modelo de 14B pesa unos 9 GB)",
            },
          ],
        },
        {
          id: "mcp",
          title: "Servidores MCP",
          description:
            "Conecta tus propias herramientas. Los servidores corren como procesos aparte en tu PC.",
          rows: [
            {
              label: "Entorno de ejecución",
              minimum:
                "Los servidores remotos (HTTP) no requieren nada; los locales (stdio) necesitan su propio entorno, como Node.js o Python",
              recommended:
                "Node.js LTS y Python 3 instalados para la mayoría de los servidores de la comunidad",
            },
            {
              label: "Memoria por servidor",
              minimum: "Cada servidor es un proceso aparte; el consumo varía según el servidor",
              recommended: "Deja margen de RAM por cada servidor que mantengas activo",
            },
            {
              label: "Conectividad",
              minimum: "Los servidores locales funcionan sin conexión",
              recommended: "Banda ancha para servidores remotos (HTTPS)",
            },
          ],
        },
      ],
      yourSystem: "Tu sistema",
      footnote:
        "Cifras provisionales. Los tamaños de IA local siguen los tamaños publicados de modelos de 4 bits más la sobrecarga del motor; las cifras de la app, los archivos y MCP son estimaciones hasta que se publiquen las pruebas de rendimiento de la versión final. El rendimiento real depende del modelo, su cuantización y tus archivos.",
    },
  };

export function getSystemRequirements(
  slug: AppPageSlug,
  locale: RequirementsLocale
): SystemRequirements {
  const base = COPY[locale];
  const filesGroup: RequirementGroup = {
    id: "files",
    title: locale === "es-MX" ? "Tus archivos" : "Your files",
    description:
      locale === "es-MX"
        ? "Los archivos grandes necesitan más memoria."
        : "Larger files need more memory.",
    rows: [FILES_ROW[slug][locale]],
  };
  return {
    ...base,
    os: {
      label: locale === "es-MX" ? "Sistema operativo" : "Operating system",
      minimum: OS_MIN[locale],
      recommended: OS_REC[locale],
    },
    groups: [base.groups[0], filesGroup, ...base.groups.slice(1)],
  };
}
