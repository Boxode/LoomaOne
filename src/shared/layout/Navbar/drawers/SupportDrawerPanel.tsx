import Link from "next/link";
import { ArrowUpRight, LifeBuoy } from "lucide-react";
import type { SiteContent } from "@/features/landing/content";
import { ICON_MAP } from "../navbar.constants";

interface Props {
  nav: SiteContent["nav"];
  isSpanish: boolean;
  onClose: () => void;
}

export function SupportDrawerPanel({ nav, isSpanish, onClose }: Props) {
  return (
    <div
      id="nav-support-panel"
      role="dialog"
      aria-label={nav.support.label}
      className="relative mx-auto max-w-[440px] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#07090F]/97 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.96)] backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-4 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.12em]">
        <span className="inline-flex items-center gap-2 text-(--muted-strong)">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          <span>{`03 // ${nav.support.statusTag ?? nav.support.label}`}</span>
        </span>
        <span className="text-[#6EE7B7]">ONLINE</span>
      </div>

      <div className="divide-y divide-[rgba(237,239,245,0.1)]">
        {nav.support.items.map((item) => {
          const Icon = ICON_MAP[item.id] ?? LifeBuoy;
          return (
            <Link
              key={item.id}
              href={item.href ?? "/#faq"}
              onClick={onClose}
              className="group flex items-start justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[rgba(255,255,255,0.03)]"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.14)] bg-[#05060A]">
                  <Icon
                    size={14}
                    aria-hidden="true"
                    className="text-(--muted-strong) transition-colors group-hover:text-(--ai-star)"
                  />
                </div>
                <div>
                  <p className="text-[0.86rem] font-medium text-(--text) group-hover:text-(--ai-star)">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[0.74rem] leading-snug text-(--muted-strong)">
                    {item.description}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-(--muted) opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--ai-star) group-hover:opacity-100"
              />
            </Link>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-[rgba(237,239,245,0.12)] bg-[#040508] px-4 py-3 font-mono text-[0.6rem]">
        <span className="uppercase tracking-widest text-(--muted)">
          {isSpanish ? "CANAL DIRECTO" : "DIRECT CHANNEL"}
        </span>
        <Link
          href="/contact"
          onClick={onClose}
          className="inline-flex items-center gap-1 uppercase tracking-[0.08em] text-[#A5B4FC] hover:text-white"
        >
          <span>{isSpanish ? "Contacto en Discord →" : "Contact on Discord →"}</span>
        </Link>
      </div>
    </div>
  );
}
