import type { SiteContent } from "../types";

export const pricing: SiteContent["pricing"] = {
  telemetry: "T+01:04 · PLANS & AI CREDITS",
  heading: "Start free. Expand when your team needs it.",
  subheadline:
    "Open-source core suite free forever. Add shared cloud credits for Looma Studio (image, video, and photo editing) or bring your own API keys.",
  billingMonthly: "Monthly",
  billingAnnual: "Annual (-20%)",
  annualHint: "Annual billing",
  creditsExplainer:
    "Manual editing and offline Windows work are unlimited ($0). Credits apply only to cloud AI generation (image, video, editing, and copilot) with automatic refund if a render fails.",
  tiers: [
    {
      id: "gratis",
      name: "Free",
      description: "For students, personal notes, and getting started on web or Windows.",
      monthlyLabel: "$0",
      annualLabel: "$0",
      creditsNote: "100 starter credits · Core suite free forever",
      features: [
        "Unlimited Looma Docs, Looma Sheets, and Looma Slides",
        "Windows desktop app (.msi) offline + BYOK keys",
        "Import & export .docx, .xlsx, .pptx, .pdf, and .csv",
      ],
      ctaLabel: "Try free on the web",
    },
    {
      id: "pro",
      name: "Pro",
      badge: "MOST POPULAR",
      highlighted: true,
      description: "For creators and teams producing imagery, video, and decks daily.",
      monthlyLabel: "$35 USD",
      annualLabel: "$28 USD",
      creditsNote: "3,900 credits / mo · Studio Image + Video + Suite",
      features: [
        "~975 Nano Banana images or ~260 Pro / 130 4K renders",
        "~243s Seedance 2.0 video or ~177s Kling 3.0 Pro",
        "Continuous shared context, optional local Windows AI & GPU priority",
      ],
      ctaLabel: "Explore models & start",
    },
    {
      id: "equipo",
      name: "Studio Max",
      description: "For studios and teams scaling cinematic video and deck production.",
      monthlyLabel: "$60 USD",
      annualLabel: "$48 USD",
      creditsNote: "6,800 credits / mo · Maximum audiovisual output",
      features: [
        "~1,700 Nano Banana images or ~453 Pro / 226 4K renders",
        "~425s Seedance 2.0 video or ~309s Kling 3.0 Pro",
        "Real-time collaboration, shared brand templates & priority support",
      ],
      ctaLabel: "View plans & credit packs",
    },
  ],
};
