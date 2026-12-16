"use client";

import { InstitutionalPageShell } from "@/shared/layout/InstitutionalPageShell";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { DiscordContactPanel } from "@/features/trust-and-support/components/DiscordContactPanel";
import { FaqDirectoryClient } from "@/features/trust-and-support/components/FaqDirectoryClient";
import { LegalDocumentLedger } from "@/features/trust-and-support/components/LegalDocumentLedger";
import { getInstitutionalContent } from "@/features/trust-and-support/content/institutional";

export function FaqPageClient() {
  const { isSpanish } = useLocale();

  return (
    <InstitutionalPageShell
      activeId="faq"
      telemetryTag={
        isSpanish ? "SOPORTE_CONOCIMIENTO // 18 ENTRADAS" : "KNOWLEDGE_BASE // 18 ENTRIES"
      }
      sectionCode="DOC_01"
      eyebrow={isSpanish ? "01 // PREGUNTAS FRECUENTES" : "01 // FREQUENTLY ASKED QUESTIONS"}
      headline={
        isSpanish ? "Respuestas directas sobre Looma One." : "Direct answers about Looma One."
      }
      headlineAccent={isSpanish ? "directas" : "Direct answers"}
      accentHex="#22D3EE"
      lead={
        isSpanish
          ? "Todo lo esencial antes de abrir tu primer proyecto: cómo opera el núcleo IA compartido, qué ocurre con tus archivos sin conexión en escritorio y cómo se miden los créditos."
          : "Everything essential before opening your first project: how Shared AI Memory works, what happens to your local files offline, and how AI credits are measured."
      }
      metaSpecs={
        isSpanish
          ? [
              { label: "Entradas indexadas", value: "18 respuestas técnicas y legales" },
              { label: "Cobertura", value: "Web · Rust/Tauri v2 · MCP · Studio" },
              { label: "Última actualización", value: "Diciembre 2026" },
            ]
          : [
              { label: "Indexed entries", value: "18 technical & legal answers" },
              { label: "Coverage", value: "Web · Rust/Tauri v2 · MCP · Studio" },
              { label: "Last updated", value: "December 2026" },
            ]
      }
    >
      <FaqDirectoryClient />
    </InstitutionalPageShell>
  );
}

export function ContactPageClient() {
  const { isSpanish } = useLocale();

  return (
    <InstitutionalPageShell
      activeId="contact"
      telemetryTag={
        isSpanish ? "CANAL DISCORD // SIN FORMULARIOS" : "DISCORD CHANNEL // ZERO FORMS"
      }
      sectionCode="DOC_04"
      eyebrow={isSpanish ? "04 // CONTACTO DIRECTO" : "04 // DIRECT CONTACT"}
      headline={
        isSpanish ? "Contacto directo dentro de Discord." : "Direct contact inside Discord."
      }
      headlineAccent={isSpanish ? "en Discord." : "inside Discord."}
      accentHex="#818CF8"
      lead={
        isSpanish
          ? "Decidimos reemplazar los formularios fríos por comunicación en tiempo real. Toda consulta técnica, reporte de error, sugerencia o aviso legal se atiende directamente en nuestro servidor de Discord."
          : "We replaced slow web forms with real-time communication. Every technical question, bug report, feature request, or legal notice is handled directly in our official Discord server."
      }
      metaSpecs={
        isSpanish
          ? [
              { label: "Canal oficial", value: "Servidor Discord Looma One" },
              { label: "Formularios web", value: "Deshabilitados (atención en vivo)" },
              { label: "Canales activos", value: "Soporte · Bugs · Producto · Legal" },
            ]
          : [
              { label: "Official channel", value: "Looma One Discord Server" },
              { label: "Web forms", value: "Disabled (live support)" },
              { label: "Active channels", value: "Support · Bugs · Product · Legal" },
            ]
      }
    >
      <DiscordContactPanel />
    </InstitutionalPageShell>
  );
}

export function PrivacyPageClient() {
  const { locale, isSpanish } = useLocale();
  const { privacySections } = getInstitutionalContent(locale);

  return (
    <InstitutionalPageShell
      activeId="privacy"
      telemetryTag={
        isSpanish
          ? "PRIVACIDAD // 12 CLÁUSULAS · GDPR · LFPDPPP"
          : "PRIVACY // 12 CLAUSES · GDPR · CCPA"
      }
      sectionCode="DOC_02"
      eyebrow={isSpanish ? "02 // AVISO DE PRIVACIDAD" : "02 // PRIVACY NOTICE"}
      headline={
        isSpanish
          ? "Tus documentos trabajan para ti, nunca para modelos externos."
          : "Your documents work for you, never for external models."
      }
      headlineAccent={isSpanish ? "para ti," : "for you,"}
      accentHex="#10B981"
      lead={
        isSpanish
          ? "Principios claros sobre qué datos procesamos en Looma One web y escritorio, cómo aislamos tu espacio de trabajo y qué ocurre cuando trabajas sin conexión."
          : "Clear principles on what data we process across Looma One web and desktop, how we isolate your workspace, and what happens when you work offline."
      }
      metaSpecs={
        isSpanish
          ? [
              { label: "Entrenamiento público", value: "Nunca con tu contenido" },
              { label: "Modo local Desktop", value: "Archivos en tu equipo" },
              { label: "Atención privacidad", value: "Discord directo (/contact)" },
            ]
          : [
              { label: "Public training", value: "Never on your content" },
              { label: "Local Desktop mode", value: "Files stay on your machine" },
              { label: "Privacy inquiries", value: "Direct Discord (/contact)" },
            ]
      }
    >
      <LegalDocumentLedger
        tocLabel={isSpanish ? "ÍNDICE DE PRIVACIDAD" : "PRIVACY INDEX"}
        sections={privacySections}
        summaryTiles={
          isSpanish
            ? [
                { label: "Entrenamiento IA", value: "0% con tus archivos", accent: "#10B981" },
                { label: "Rastreadores / Ads", value: "Ninguno", accent: "#22D3EE" },
                { label: "Exportación abierta", value: ".docx · .xlsx · .pptx · .pdf" },
                { label: "Control de datos", value: "Borrado bajo solicitud", accent: "#FFF4E0" },
              ]
            : [
                { label: "AI Training", value: "0% on your files", accent: "#10B981" },
                { label: "Trackers / Ads", value: "None", accent: "#22D3EE" },
                { label: "Open export", value: ".docx · .xlsx · .pptx · .pdf" },
                { label: "Data control", value: "Delete on request", accent: "#FFF4E0" },
              ]
        }
      />
    </InstitutionalPageShell>
  );
}

export function TermsPageClient() {
  const { locale, isSpanish } = useLocale();
  const { termsSections } = getInstitutionalContent(locale);

  return (
    <InstitutionalPageShell
      activeId="terms"
      telemetryTag={
        isSpanish
          ? "TÉRMINOS // 12 CLÁUSULAS · MARCO CORPORATIVO"
          : "TERMS // 12 CLAUSES · CORPORATE FRAMEWORK"
      }
      sectionCode="DOC_03"
      eyebrow={isSpanish ? "03 // TÉRMINOS DE SERVICIO" : "03 // TERMS OF SERVICE"}
      headline={
        isSpanish
          ? "Condiciones claras para crear sin letra pequeña."
          : "Clear terms to create with zero fine print."
      }
      headlineAccent={isSpanish ? "sin letra pequeña." : "zero fine print."}
      accentHex="#FFF4E0"
      lead={
        isSpanish
          ? "Reglas transparentes sobre propiedad intelectual de tus proyectos, uso de créditos generativos, cliente de escritorio nativo y compatibilidad de formatos."
          : "Transparent rules on 100% intellectual property ownership, generative AI credits, native desktop usage, and open file compatibility."
      }
      metaSpecs={
        isSpanish
          ? [
              { label: "Titularidad archivos", value: "100% del usuario" },
              { label: "Plataformas cubiertas", value: "Web + Desktop (Win / macOS)" },
              { label: "Revisión vigente", value: "Diciembre 2026" },
            ]
          : [
              { label: "File ownership", value: "100% yours" },
              { label: "Covered platforms", value: "Web + Desktop (Win / macOS)" },
              { label: "Current revision", value: "December 2026" },
            ]
      }
    >
      <LegalDocumentLedger
        tocLabel={isSpanish ? "ÍNDICE CONTRACTUAL" : "TERMS INDEX"}
        sections={termsSections}
        summaryTiles={
          isSpanish
            ? [
                { label: "Propiedad contenido", value: "Tuya al 100%", accent: "#FFF4E0" },
                { label: "Edición manual", value: "0 créditos IA", accent: "#10B981" },
                { label: "Macros terceros", value: "Deshabilitadas por seguridad" },
                { label: "Soporte y disputas", value: "Canal Discord /contact", accent: "#22D3EE" },
              ]
            : [
                { label: "Content ownership", value: "100% yours", accent: "#FFF4E0" },
                { label: "Manual editing", value: "0 AI credits", accent: "#10B981" },
                { label: "Third-party macros", value: "Disabled for safety" },
                { label: "Support & disputes", value: "Discord /contact", accent: "#22D3EE" },
              ]
        }
      />
    </InstitutionalPageShell>
  );
}
