import type { Post, PostAuthor } from "./types";

export const POST_AUTHORS: Record<Post["authorId"], PostAuthor> = {
  team: {
    id: "team",
    name: { "en": "Looma One Team", "es-MX": "Equipo Looma One" },
    role: { "en": "Product & Editorial", "es-MX": "Producto y Editorial" },
  },
  engineering: {
    id: "engineering",
    name: { "en": "Looma Engineering", "es-MX": "Ingeniería Looma" },
    role: { "en": "Platform & Desktop", "es-MX": "Plataforma y Escritorio" },
  },
};

export const POSTS: Post[] = [
  {
    slug: "introducing-looma-one",
    publishedAt: "2026-12-16",
    category: "product",
    accent: "star",
    authorId: "team",
    featured: true,
    translations: {
      "en": {
        title: "Introducing Looma One: one AI, all your work",
        kicker: "THE SUITE",
        excerpt:
          "Docs, Sheets, Slides and PDF now share one memory. Here is what Looma One is, who it is for, and what ships on day one.",
        body: [
          {
            type: "p",
            text: "Office work is rarely one document. A budget lives in a spreadsheet, the story around it in a document, and the pitch in a deck. Every time a number changes, someone copies it three times, and sooner or later one copy goes stale.",
          },
          {
            type: "p",
            text: "Looma One starts from a different premise: the whole project should share one living context. Looma Docs, Looma Sheets, Looma Slides and Looma PDF are separate tools that read from, and write to, the same AI memory.",
          },
          { type: "h2", text: "What ships today" },
          {
            type: "list",
            items: [
              "Looma Docs, Looma Sheets and Looma Slides on the web, free for unlimited personal use.",
              "Looma PDF for reading and editing PDFs next to the rest of your project.",
              "A Windows desktop app that opens local files and keeps working offline.",
              "Import and export for .docx, .xlsx, .pptx, .pdf and .csv, so nothing is locked in.",
            ],
          },
          { type: "h2", text: "One shared memory" },
          {
            type: "p",
            text: "Shared AI Memory is the core idea. Change a figure in Looma Sheets and the executive summary in Looma Docs and the KPI card in Looma Slides update from the same source, without re-exporting or pasting.",
          },
          {
            type: "callout",
            label: "In short",
            text: "Manual editing and offline desktop work are unlimited and cost nothing. Credits are only spent on cloud AI generation.",
          },
          { type: "h2", text: "Where to go next" },
          {
            type: "p",
            text: "Open the suite on the web, download the desktop app, or read how Shared AI Memory works under the hood in our engineering notes.",
          },
        ],
      },
      "es-MX": {
        title: "Presentamos Looma One: una IA, todo tu trabajo",
        kicker: "LA SUITE",
        excerpt:
          "Docs, Sheets, Slides y PDF ahora comparten una sola memoria. Esto es Looma One, para quién es y qué incluye desde el primer día.",
        body: [
          {
            type: "p",
            text: "El trabajo de oficina rara vez es un solo documento. El presupuesto vive en una hoja de cálculo, la narrativa en un documento y la propuesta en una presentación. Cada vez que cambia una cifra, alguien la copia tres veces y tarde o temprano una copia queda desactualizada.",
          },
          {
            type: "p",
            text: "Looma One parte de otra premisa: todo el proyecto debe compartir un contexto vivo. Looma Docs, Looma Sheets, Looma Slides y Looma PDF son herramientas independientes que leen y escriben en la misma memoria de IA.",
          },
          { type: "h2", text: "Qué incluye hoy" },
          {
            type: "list",
            items: [
              "Looma Docs, Looma Sheets y Looma Slides en la web, gratis y sin límite para uso personal.",
              "Looma PDF para leer y editar PDF junto al resto de tu proyecto.",
              "Una app de escritorio para Windows que abre archivos locales y sigue funcionando sin conexión.",
              "Importación y exportación de .docx, .xlsx, .pptx, .pdf y .csv, para que nada quede atrapado.",
            ],
          },
          { type: "h2", text: "Una sola memoria compartida" },
          {
            type: "p",
            text: "La Memoria IA Compartida es la idea central. Cambia una cifra en Looma Sheets y el resumen ejecutivo en Looma Docs y la tarjeta de KPI en Looma Slides se actualizan desde la misma fuente, sin reexportar ni pegar.",
          },
          {
            type: "callout",
            label: "En resumen",
            text: "La edición manual y el trabajo sin conexión en escritorio son ilimitados y no cuestan nada. Los créditos solo se gastan en generación de IA en la nube.",
          },
          { type: "h2", text: "Siguientes pasos" },
          {
            type: "p",
            text: "Abre la suite en la web, descarga la app de escritorio o lee cómo funciona la Memoria IA Compartida en nuestras notas de ingeniería.",
          },
        ],
      },
    },
  },
  {
    slug: "shared-ai-memory-explained",
    publishedAt: "2026-12-10",
    category: "product",
    accent: "sheets",
    authorId: "team",
    translations: {
      "en": {
        title: "Shared AI Memory: how a number travels from Sheets to Slides and Docs",
        kicker: "SHARED MEMORY",
        excerpt:
          "A walkthrough of the live context that keeps a spreadsheet total, an executive summary and a slide headline in agreement.",
        body: [
          {
            type: "p",
            text: "Take a quarterly close of $43,280. In most stacks that figure is typed into a spreadsheet, retyped into a brief and retyped again on a slide. Three copies, three chances to drift.",
          },
          { type: "h2", text: "The thread of light" },
          {
            type: "p",
            text: "In Looma One the total is published once, from a live range in Looma Sheets, to the shared core. Looma Docs and Looma Slides subscribe to it. When the scenario changes to $46,260, the prose in the brief and the headline on slide 02 follow.",
          },
          {
            type: "stats",
            items: [
              { value: "1", label: "source of truth per figure" },
              { value: "3", label: "apps that stay in sync" },
              { value: "0", label: "manual re-exports" },
            ],
          },
          { type: "h2", text: "Auditable by design" },
          {
            type: "p",
            text: "Shared does not mean opaque. Edits proposed by the AI arrive as inline diffs, and spreadsheet logic stays in plain, auditable formulas, so a person is always the final decision-maker.",
          },
          {
            type: "quote",
            text: "AI-generated text, formulas and clauses should be reviewed before formal use, especially for legal, tax and financial work.",
            cite: "Looma One FAQ",
          },
          { type: "h2", text: "Workspace-scoped" },
          {
            type: "p",
            text: "The memory is scoped to your workspace. Documents, prompts and outputs are processed to fulfil actions you start and are never used to train public AI models.",
          },
        ],
      },
      "es-MX": {
        title: "Memoria IA Compartida: cómo viaja una cifra de Sheets a Slides y Docs",
        kicker: "MEMORIA COMPARTIDA",
        excerpt:
          "Un recorrido por el contexto vivo que mantiene de acuerdo el total de una hoja, un resumen ejecutivo y el titular de una lámina.",
        body: [
          {
            type: "p",
            text: "Imagina un cierre trimestral de $43,280. En la mayoría de las herramientas esa cifra se escribe en una hoja, se reescribe en un informe y se vuelve a escribir en una lámina. Tres copias, tres oportunidades de desfase.",
          },
          { type: "h2", text: "El hilo de luz" },
          {
            type: "p",
            text: "En Looma One el total se publica una sola vez, desde un rango vivo en Looma Sheets, hacia el núcleo compartido. Looma Docs y Looma Slides se suscriben a él. Cuando el escenario cambia a $46,260, el texto del informe y el titular de la lámina 02 lo siguen.",
          },
          {
            type: "stats",
            items: [
              { value: "1", label: "fuente de verdad por cifra" },
              { value: "3", label: "apps siempre sincronizadas" },
              { value: "0", label: "reexportaciones manuales" },
            ],
          },
          { type: "h2", text: "Auditable por diseño" },
          {
            type: "p",
            text: "Compartido no significa opaco. Las ediciones propuestas por la IA llegan como diferencias en línea y la lógica de la hoja se mantiene en fórmulas claras y auditables, de modo que una persona siempre toma la decisión final.",
          },
          {
            type: "quote",
            text: "El texto, las fórmulas y las cláusulas generadas por IA deben revisarse antes de su uso formal, sobre todo en trabajo legal, fiscal y financiero.",
            cite: "Preguntas frecuentes de Looma One",
          },
          { type: "h2", text: "Limitada a tu espacio de trabajo" },
          {
            type: "p",
            text: "La memoria está limitada a tu espacio de trabajo. Los documentos, indicaciones y resultados se procesan para cumplir acciones que tú inicias y nunca se usan para entrenar modelos de IA públicos.",
          },
        ],
      },
    },
  },
  {
    slug: "why-rust-and-tauri-v2",
    publishedAt: "2026-12-03",
    category: "engineering",
    accent: "docs",
    authorId: "engineering",
    translations: {
      "en": {
        title: "Why the desktop app is built with Rust and Tauri v2",
        kicker: "DESKTOP",
        excerpt:
          "Instant startup, local files and offline AI without shipping a browser engine of our own. The reasoning behind the desktop stack.",
        body: [
          {
            type: "p",
            text: "The Looma One desktop app is built with Rust and Tauri v2. There is no Electron in it. That choice shapes almost everything users feel: how fast it opens, how much memory it asks for and how it treats their files.",
          },
          { type: "h2", text: "What we optimised for" },
          {
            type: "list",
            ordered: true,
            items: [
              "Instant startup, so opening a document feels like opening a file, not launching a platform.",
              "Direct access to folders on disk, with no upload step before you can work.",
              "Full offline operation: draft, recalculate and refine anywhere, then reconcile automatically when you reconnect.",
              "Local AI tuned to the machine's RAM and CPU, running on 127.0.0.1 so nothing leaves the device.",
            ],
          },
          { type: "h2", text: "Installers for every environment" },
          {
            type: "p",
            text: "Windows 10 and 11 (64-bit) builds ship as a standard .exe for individuals and an .msi for managed deployments, each published with a SHA-256 checksum so IT teams can verify what they install.",
          },
          {
            type: "callout",
            label: "Recommended",
            text: "8 GB of RAM is recommended if you plan to run local AI models alongside the suite.",
          },
        ],
      },
      "es-MX": {
        title: "Por qué la app de escritorio usa Rust y Tauri v2",
        kicker: "ESCRITORIO",
        excerpt:
          "Arranque instantáneo, archivos locales e IA sin conexión sin empaquetar nuestro propio motor de navegador. El razonamiento detrás del stack de escritorio.",
        body: [
          {
            type: "p",
            text: "La app de escritorio de Looma One está construida con Rust y Tauri v2. No lleva Electron. Esa decisión define casi todo lo que sienten las personas: qué tan rápido abre, cuánta memoria pide y cómo trata sus archivos.",
          },
          { type: "h2", text: "Qué optimizamos" },
          {
            type: "list",
            ordered: true,
            items: [
              "Arranque instantáneo, para que abrir un documento se sienta como abrir un archivo y no como lanzar una plataforma.",
              "Acceso directo a carpetas del disco, sin paso previo de carga.",
              "Operación completa sin conexión: redacta, recalcula y pule donde sea, y reconcilia automáticamente al reconectarte.",
              "IA local ajustada a la RAM y CPU del equipo, ejecutándose en 127.0.0.1 para que nada salga del dispositivo.",
            ],
          },
          { type: "h2", text: "Instaladores para cada entorno" },
          {
            type: "p",
            text: "Las compilaciones para Windows 10 y 11 (64 bits) se publican como .exe estándar para personas y .msi para despliegues administrados, cada una con su suma SHA-256 para que los equipos de TI verifiquen lo que instalan.",
          },
          {
            type: "callout",
            label: "Recomendado",
            text: "Se recomiendan 8 GB de RAM si planeas ejecutar modelos de IA locales junto con la suite.",
          },
        ],
      },
    },
  },
  {
    slug: "local-ai-byok-or-cloud-credits",
    publishedAt: "2026-11-24",
    category: "privacy",
    accent: "pdf",
    authorId: "team",
    translations: {
      "en": {
        title: "Local AI, BYOK or Cloud Credits: choosing where your data goes",
        kicker: "PRIVACY",
        excerpt:
          "Three ways to power the same features, each with a different privacy and cost profile. A plain-language comparison.",
        body: [
          {
            type: "p",
            text: "Looma One does not force a single AI path. You can pick, per workflow, where processing happens. Here is how the three options differ.",
          },
          { type: "h2", text: "Built-in Local AI" },
          {
            type: "p",
            text: "Models run on your own machine, bound to 127.0.0.1 and matched to your hardware. Zero bytes leave your network, which makes it the strictest option for sensitive documents.",
          },
          { type: "h2", text: "Bring Your Own Key (BYOK)" },
          {
            type: "p",
            text: "Requests go straight to your own account with Google Gemini, Anthropic Claude, OpenAI, Grok or FAL. Your agreement with that provider governs the data, and Looma One does not sit in the middle of billing.",
          },
          { type: "h2", text: "Looma Cloud Credits" },
          {
            type: "p",
            text: "Managed, zero-retention cloud pipelines shared across the office suite and Looma Studio. Credits are spent only on cloud generation, and a failed render is refunded automatically.",
          },
          {
            type: "stats",
            items: [
              { value: "100", label: "starter credits on the Free plan" },
              { value: "$0", label: "for manual editing and offline work" },
            ],
          },
          {
            type: "callout",
            label: "Never trained on",
            text: "Customer documents, prompts and outputs are never used to train public AI models, and workspace content is never sold or shared with advertisers.",
          },
        ],
      },
      "es-MX": {
        title: "IA local, BYOK o Créditos en la nube: elige a dónde van tus datos",
        kicker: "PRIVACIDAD",
        excerpt:
          "Tres formas de impulsar las mismas funciones, cada una con un perfil distinto de privacidad y costo. Una comparación en lenguaje claro.",
        body: [
          {
            type: "p",
            text: "Looma One no te obliga a un solo camino de IA. Puedes elegir, por flujo de trabajo, dónde ocurre el procesamiento. Así se diferencian las tres opciones.",
          },
          { type: "h2", text: "IA local integrada" },
          {
            type: "p",
            text: "Los modelos se ejecutan en tu propio equipo, ligados a 127.0.0.1 y ajustados a tu hardware. Ningún byte sale de tu red, lo que la convierte en la opción más estricta para documentos sensibles.",
          },
          { type: "h2", text: "Trae tu propia llave (BYOK)" },
          {
            type: "p",
            text: "Las solicitudes van directo a tu propia cuenta de Google Gemini, Anthropic Claude, OpenAI, Grok o FAL. Tu contrato con ese proveedor rige los datos y Looma One no interviene en la facturación.",
          },
          { type: "h2", text: "Créditos Looma en la nube" },
          {
            type: "p",
            text: "Pipelines en la nube administrados y sin retención, compartidos entre la suite ofimática y Looma Studio. Los créditos solo se gastan en generación en la nube y un render fallido se reembolsa automáticamente.",
          },
          {
            type: "stats",
            items: [
              { value: "100", label: "créditos iniciales en el plan Gratis" },
              { value: "$0", label: "por edición manual y trabajo sin conexión" },
            ],
          },
          {
            type: "callout",
            label: "Nunca para entrenar",
            text: "Los documentos, indicaciones y resultados de los clientes nunca se usan para entrenar modelos de IA públicos, y el contenido del espacio de trabajo jamás se vende ni se comparte con anunciantes.",
          },
        ],
      },
    },
  },
  {
    slug: "how-ai-credits-work",
    publishedAt: "2026-11-12",
    category: "guides",
    accent: "slides",
    authorId: "team",
    translations: {
      "en": {
        title: "How AI credits work: a practical guide",
        kicker: "GUIDE",
        excerpt:
          "What spends credits, what never does, and how to start free and expand only when your team needs more.",
        body: [
          {
            type: "p",
            text: "Credits exist for one reason: cloud AI generation costs real compute. Everything else in Looma One stays unmetered.",
          },
          { type: "h2", text: "What never costs credits" },
          {
            type: "list",
            items: [
              "Writing, formatting and editing by hand in Docs, Sheets and Slides.",
              "Anything you do offline in the Windows desktop app.",
              "Importing and exporting .docx, .xlsx, .pptx, .pdf and .csv.",
              "AI that runs locally on your machine, or through your own API keys (BYOK).",
            ],
          },
          { type: "h2", text: "What does" },
          {
            type: "p",
            text: "Cloud generation: image, video, editing and the copilot running on managed infrastructure through Looma Studio. If a render fails, the credits are refunded automatically.",
          },
          { type: "h2", text: "Start free, grow later" },
          {
            type: "p",
            text: "The Free plan includes 100 starter credits and the full core suite. Paid plans add shared cloud credits and credit packs for teams that generate more. You can switch or cancel your billing cycle at any time, and annual billing saves 20%.",
          },
          {
            type: "callout",
            label: "Rule of thumb",
            text: "If you never touch cloud generation, you never need credits.",
          },
        ],
      },
      "es-MX": {
        title: "Cómo funcionan los créditos de IA: guía práctica",
        kicker: "GUÍA",
        excerpt:
          "Qué gasta créditos, qué nunca lo hace y cómo empezar gratis y ampliar solo cuando tu equipo lo necesite.",
        body: [
          {
            type: "p",
            text: "Los créditos existen por una razón: la generación de IA en la nube consume cómputo real. Todo lo demás en Looma One no tiene medición.",
          },
          { type: "h2", text: "Lo que nunca cuesta créditos" },
          {
            type: "list",
            items: [
              "Escribir, dar formato y editar a mano en Docs, Sheets y Slides.",
              "Todo lo que hagas sin conexión en la app de escritorio para Windows.",
              "Importar y exportar .docx, .xlsx, .pptx, .pdf y .csv.",
              "La IA que corre localmente en tu equipo o con tus propias llaves de API (BYOK).",
            ],
          },
          { type: "h2", text: "Lo que sí" },
          {
            type: "p",
            text: "La generación en la nube: imagen, video, edición y el copiloto en infraestructura administrada a través de Looma Studio. Si un render falla, los créditos se reembolsan automáticamente.",
          },
          { type: "h2", text: "Empieza gratis, crece después" },
          {
            type: "p",
            text: "El plan Gratis incluye 100 créditos iniciales y toda la suite base. Los planes de pago añaden créditos compartidos en la nube y paquetes de créditos para equipos que generan más. Puedes cambiar o cancelar tu ciclo de facturación en cualquier momento, y la facturación anual ahorra 20%.",
          },
          {
            type: "callout",
            label: "Regla práctica",
            text: "Si nunca usas generación en la nube, nunca necesitas créditos.",
          },
        ],
      },
    },
  },
];
