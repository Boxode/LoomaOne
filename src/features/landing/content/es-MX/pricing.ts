import type { SiteContent } from "../types";

export const pricing: SiteContent["pricing"] = {
  telemetry: "T+01:04 · PLANES Y CRÉDITOS IA",
  heading: "Empieza gratis. Escala cuando tu equipo lo pida.",
  subheadline:
    "Suite ofimática abierta y gratuita para siempre. Añade créditos compartidos para Looma Studio (imagen, video y edición IA) o conecta tus propias API keys.",
  billingMonthly: "Mensual",
  billingAnnual: "Anual (-20%)",
  annualHint: "Facturación anual",
  creditsExplainer:
    "La edición manual y el trabajo sin conexión son ilimitados ($0). Los créditos aplican únicamente a generación IA en la nube (imagen, video, edición y copilot) y se reembolsan automáticamente si un render falla.",
  tiers: [
    {
      id: "gratis",
      name: "Gratis",
      description: "Para estudiantes, notas personales y primeros proyectos en la web o Windows.",
      monthlyLabel: "$0",
      annualLabel: "$0",
      creditsNote: "100 créditos iniciales · Suite Core gratis siempre",
      features: [
        "Looma Docs, Looma Sheets y Looma Slides sin límites",
        "Aplicación de escritorio Windows (.msi) offline + BYOK",
        "Importación y exportación .docx, .xlsx, .pptx, .pdf y .csv",
      ],
      ctaLabel: "Probar gratis en la web",
    },
    {
      id: "pro",
      name: "Pro",
      badge: "MÁS POPULAR",
      highlighted: true,
      description: "Para creadores y profesionales que generan imagen, video y decks cada día.",
      monthlyLabel: "$35 USD",
      annualLabel: "$28 USD",
      creditsNote: "3,900 créditos / mes · Studio Imagen + Video + Suite",
      features: [
        "~975 imágenes Nano Banana o ~260 renders Pro / 130 en 4K",
        "~243 s de video Seedance 2.0 o ~177 s en Kling 3.0 Pro",
        "Contexto compartido continuo, IA local Windows y prioridad GPU",
      ],
      ctaLabel: "Ver modelos y empezar",
    },
    {
      id: "equipo",
      name: "Studio Max",
      description: "Para estudios y equipos con alto volumen en video cinematográfico y decks.",
      monthlyLabel: "$60 USD",
      annualLabel: "$48 USD",
      creditsNote: "6,800 créditos / mes · Máxima capacidad audiovisual",
      features: [
        "~1,700 imágenes Nano Banana o ~453 renders Pro / 226 en 4K",
        "~425 s de video Seedance 2.0 o ~309 s en Kling 3.0 Pro",
        "Colaboración en tiempo real, plantillas de marca y soporte prioritario",
      ],
      ctaLabel: "Explorar planes y recargas",
    },
  ],
};
