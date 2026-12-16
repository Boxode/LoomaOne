import {
  FileText,
  HelpCircle,
  Layers,
  LifeBuoy,
  Monitor,
  Newspaper,
  Palette,
  PlayCircle,
  Presentation,
  ShieldCheck,
  Sparkles,
  Table2,
} from "lucide-react";
import type { AppKey } from "@/features/landing/content";

export type OpenMenu = "apps" | "resources" | "support" | "studio" | null;

export const ICON_MAP: Record<string, typeof FileText> = {
  "docs": FileText,
  "sheets": Table2,
  "slides": Presentation,
  "desktop": Monitor,
  "memory": Sparkles,
  "news": Newspaper,
  "faq": HelpCircle,
  "press-kit": Palette,
  "tutorials": PlayCircle,
  "help-center": LifeBuoy,
  "compatibility": Layers,
  "priority-support": ShieldCheck,
};

export const ORBIT_CARD_ACCENT: Record<
  AppKey | "pdf",
  {
    topBar: string;
    metaText: string;
    hoverBg: string;
  }
> = {
  docs: {
    topBar: "bg-[#22D3EE]",
    metaText: "text-[#67E8F9]",
    hoverBg: "hover:bg-[rgba(34,211,238,0.06)]",
  },
  sheets: {
    topBar: "bg-[#10B981]",
    metaText: "text-[#6EE7B7]",
    hoverBg: "hover:bg-[rgba(16,185,129,0.06)]",
  },
  slides: {
    topBar: "bg-[#F97316]",
    metaText: "text-[#FDBA74]",
    hoverBg: "hover:bg-[rgba(249,115,22,0.06)]",
  },
  pdf: {
    topBar: "bg-[#E11D48]",
    metaText: "text-[#FDA4AF]",
    hoverBg: "hover:bg-[rgba(225,29,72,0.06)]",
  },
};
