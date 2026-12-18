/** Press descriptions. Standalone (no aliases) so build scripts can import it directly. */
export type BoilerplateLength = "short" | "medium" | "long";

export const BOILERPLATE: Record<"en" | "es-MX", Record<BoilerplateLength, string>> = {
  "en": {
    short:
      "Looma One is an AI-native productivity suite where documents, spreadsheets and presentations share one memory. Looma Docs, Sheets, Slides and PDF run on the web and on Windows, with the core suite free forever.",
    medium:
      "Looma One is an AI-native productivity suite that unites Looma Docs, Looma Sheets, Looma Slides and Looma PDF around one shared AI and one shared context. Change a figure in a spreadsheet and the brief and the slide that depend on it update from the same source. It runs on the web and as a fast Windows desktop app built with Rust and Tauri v2 that works fully offline. The core suite is free, with optional cloud credits for generative features.",
    long: "Looma One is an AI-native productivity suite built on a simple idea: every file in a project should share the same living context. Looma Docs, Looma Sheets, Looma Slides and Looma PDF are separate, focused tools connected by Shared AI Memory, so a number changed in a spreadsheet flows into the executive summary and the presentation without copying or re-exporting. Looma One opens and saves .docx, .xlsx, .pptx, .pdf and .csv, so work is never locked in. It runs in the browser and as a Windows desktop app, built with Rust and Tauri v2, that starts instantly, opens local folders and keeps working offline. People choose where AI runs: built-in local models on their own machine, their own API keys (BYOK, including MCP servers), or managed Looma Cloud Credits. Customer content is never used to train public AI models. The core suite is free, and credits are only spent on cloud generation through Looma Studio.",
  },
  "es-MX": {
    short:
      "Looma One es una suite de productividad nativa de IA donde documentos, hojas de cálculo y presentaciones comparten una sola memoria. Looma Docs, Sheets, Slides y PDF funcionan en la web y en Windows, con la suite base gratis para siempre.",
    medium:
      "Looma One es una suite de productividad nativa de IA que une Looma Docs, Looma Sheets, Looma Slides y Looma PDF en torno a una IA compartida y un contexto compartido. Cambia una cifra en una hoja de cálculo y el informe y la lámina que dependen de ella se actualizan desde la misma fuente. Funciona en la web y como una app de escritorio rápida para Windows, construida con Rust y Tauri v2, que opera por completo sin conexión. La suite base es gratuita, con créditos en la nube opcionales para funciones generativas.",
    long: "Looma One es una suite de productividad nativa de IA construida sobre una idea simple: todos los archivos de un proyecto deben compartir el mismo contexto vivo. Looma Docs, Looma Sheets, Looma Slides y Looma PDF son herramientas independientes y enfocadas, conectadas por la Memoria IA Compartida, de modo que un número cambiado en una hoja de cálculo llega al resumen ejecutivo y a la presentación sin copiar ni reexportar. Looma One abre y guarda .docx, .xlsx, .pptx, .pdf y .csv, así que el trabajo nunca queda atrapado. Funciona en el navegador y como app de escritorio para Windows, construida con Rust y Tauri v2, que arranca al instante, abre carpetas locales y sigue funcionando sin conexión. Cada persona decide dónde corre la IA: modelos locales integrados en su propio equipo, sus propias llaves de API (BYOK, incluidos servidores MCP) o Créditos Looma administrados en la nube. El contenido de los clientes nunca se usa para entrenar modelos de IA públicos. La suite base es gratuita y los créditos solo se gastan en generación en la nube a través de Looma Studio.",
  },
};
