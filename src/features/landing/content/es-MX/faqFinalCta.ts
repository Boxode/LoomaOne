import type { SiteContent } from "../types";
import { LAUNCHER_VERSION } from "@/shared/lib/release-versions";

export const faqFinalCta: SiteContent["faqFinalCta"] = {
  telemetry: "T+01:12 · PREGUNTAS FRECUENTES",
  heading: "Respuestas directas antes de empezar.",
  items: [
    {
      id: "privacidad",
      question: "¿Looma One usa mis documentos para entrenar modelos públicos?",
      answer:
        "No. Tu contenido y tus datos se procesan exclusivamente para responder dentro de tu espacio de trabajo y mantener el contexto entre tus propios archivos.",
    },
    {
      id: "contexto",
      question: "¿Qué significa exactamente que Looma Docs, Sheets y Slides compartan memoria?",
      answer:
        "Cuando enlazas un proyecto en Looma One, una cifra que cambia en Looma Sheets puede actualizar el resumen de Looma Docs y las láminas de Looma Slides sin copiar ni pegar manualmente.",
    },
    {
      id: "offline",
      question: "¿Puedo trabajar sin internet en la versión de Windows?",
      answer:
        "Sí. La aplicación de escritorio (.msi) abre archivos locales, edita texto, recalcula hojas y arma presentaciones completamente sin conexión. Al volver en línea, los cambios se sincronizan en orden.",
    },
    {
      id: "formatos",
      question: "¿Qué pasa si ya tengo archivos en Word, Excel o PowerPoint?",
      answer:
        "Puedes abrir y exportar formatos .docx, .xlsx, .pptx, .pdf y .csv. Conservamos estructura, estilos principales, tablas y fórmulas estándar; las macros heredadas de terceros no se ejecutan por seguridad.",
    },
    {
      id: "creditos",
      question: "¿Cómo funcionan los créditos de IA en los planes?",
      answer:
        "Solo consumes créditos cuando pides a la IA redactar, transformar un rango o generar láminas. Escribir, calcular fórmulas manualmente, colaborar y abrir archivos locales nunca consume créditos.",
    },
    {
      id: "plataformas",
      question: "¿En qué plataformas está disponible Looma One?",
      answer:
        "Puedes usar Looma One directamente desde cualquier navegador moderno en la web o instalar la versión nativa de escritorio para Windows 10 y Windows 11 (64-bit).",
    },
  ],
  finalCta: {
    telemetry: "T+01:18 · CIERRE DE ÓRBITA",
    headline: "Tu próximo proyecto empieza en un solo hilo.",
    subheadline: "Abre Looma One en tu navegador o descarga la versión sin conexión para Windows.",
    promptPlaceholder: "Describe lo que quieres construir hoy...",
    primaryCta: "Probar gratis en la web",
    secondaryCta: "Descargar para Windows",
    versionTag: `[v${LAUNCHER_VERSION}]`,
    rewindLabel: "Contraer estrella",
  },
};
