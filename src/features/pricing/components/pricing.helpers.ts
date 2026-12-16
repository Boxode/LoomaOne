import type { ModelCategory, PricingPagePlan } from "@/features/pricing/content/pricing";

export type EstimatorPlanId = "basico" | "pro" | "max";

export const ESTIMATOR_PLAN_CREDITS: Record<EstimatorPlanId, number> = {
  basico: 1000,
  pro: 3900,
  max: 6800,
};

export const CATEGORY_ACCENT: Record<
  Exclude<ModelCategory, "all">,
  { dot: string; badge: string; label: string }
> = {
  image: {
    dot: "#10B981",
    badge: "border-[rgba(16,185,129,0.34)] bg-[rgba(16,185,129,0.08)] text-[#6EE7B7]",
    label: "Imagen IA",
  },
  video: {
    dot: "#F43F5E",
    badge: "border-[rgba(244,63,94,0.34)] bg-[rgba(244,63,94,0.08)] text-[#FDA4AF]",
    label: "Video IA",
  },
  editing: {
    dot: "#818CF8",
    badge: "border-[rgba(129,140,248,0.34)] bg-[rgba(129,140,248,0.08)] text-[#C7D2FE]",
    label: "Edición IA",
  },
  suite: {
    dot: "#22D3EE",
    badge: "border-[rgba(34,211,238,0.34)] bg-[rgba(34,211,238,0.08)] text-[#67E8F9]",
    label: "Suite",
  },
};

export function getPlanBadgeStyle(color?: PricingPagePlan["badgeColor"]): string {
  if (color === "emerald") {
    return "border-[rgba(16,185,129,0.45)] bg-[rgba(16,185,129,0.12)] text-[#6EE7B7]";
  }
  if (color === "cyan") {
    return "border-[rgba(34,211,238,0.4)] bg-[rgba(34,211,238,0.1)] text-[#67E8F9]";
  }
  return "border-[rgba(255,244,224,0.42)] bg-[rgba(255,244,224,0.1)] text-[var(--ai-star)]";
}

export function formatYield(
  creditsBudget: number,
  costPerUnit: number,
  unitLabel: string,
  locale: "en" | "es-MX" = "en"
): string {
  const isEs = locale === "es-MX";
  if (costPerUnit <= 0) return isEs ? "Ilimitado · $0" : "Unlimited · $0";
  const count = Math.floor(creditsBudget / costPerUnit);
  const formatted = count.toLocaleString(isEs ? "es-MX" : "en-US");
  if (unitLabel === "segundo") return isEs ? `~${formatted} s de video` : `~${formatted}s video`;
  if (unitLabel === "imagen") return isEs ? `~${formatted} imágenes` : `~${formatted} images`;
  if (unitLabel === "imagen 4K")
    return isEs ? `~${formatted} renders 4K` : `~${formatted} 4K renders`;
  if (unitLabel === "edición") return isEs ? `~${formatted} recortes` : `~${formatted} edits`;
  if (unitLabel === "operación") return isEs ? `~${formatted} vectores` : `~${formatted} vectors`;
  if (unitLabel === "retoque") return isEs ? `~${formatted} retoques` : `~${formatted} retouches`;
  if (unitLabel === "foto 4K") return isEs ? `~${formatted} fotos 4K` : `~${formatted} 4K photos`;
  if (unitLabel === "acción IA")
    return isEs ? `~${formatted} consultas` : `~${formatted} AI actions`;
  if (unitLabel === "deck") return isEs ? `~${formatted} presentaciones` : `~${formatted} decks`;
  return `~${formatted}`;
}
