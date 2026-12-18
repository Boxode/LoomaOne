import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { SiteContent } from "@/features/landing/content";
import { ICON_MAP } from "../navbar.constants";

interface Props {
  nav: SiteContent["nav"];
  onClose: () => void;
}

export function ResourcesDrawerPanel({ nav, onClose }: Props) {
  return (
    <div
      id="nav-resources-panel"
      role="dialog"
      aria-label={nav.resources.label}
      className="relative mx-auto max-w-[680px] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#07090F]/97 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.96)] backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-5 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em]">
        <span className="text-(--ai-star)">{`02 // ${nav.resources.statusTag ?? nav.resources.label}`}</span>
        <span className="text-(--muted)">SPEC_ARCHIVE</span>
      </div>

      <div className="grid grid-cols-[1.08fr_1fr]">
        {/* Left: Practical Guides & FAQ */}
        <div className="divide-y divide-[rgba(237,239,245,0.1)] p-4">
          {nav.resources.items
            .filter((item) => item.id === "faq" || item.id === "tutorials")
            .map((item) => {
              const Icon = ICON_MAP[item.id] ?? Sparkles;
              return (
                <Link
                  key={item.id}
                  href={item.href ?? "/#hero"}
                  onClick={onClose}
                  className="group flex items-start gap-3 py-3 first:pt-1 last:pb-1 transition-colors"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[rgba(237,239,245,0.14)] bg-[#05060A]">
                    <Icon
                      size={14}
                      aria-hidden="true"
                      className={item.id === "faq" ? "text-[#22D3EE]" : "text-[#10B981]"}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[0.86rem] font-medium text-(--text) group-hover:text-(--ai-star)">
                        {item.label}
                      </span>
                      {item.badge ? (
                        <span className="rounded-[3px] border border-[rgba(16,185,129,0.28)] bg-[rgba(16,185,129,0.1)] px-1.5 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.08em] text-[#6EE7B7]">
                          {item.badge}
                        </span>
                      ) : (
                        <ArrowUpRight
                          size={13}
                          aria-hidden="true"
                          className="text-(--muted) opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      )}
                    </div>
                    <p className="mt-1 text-[0.74rem] leading-snug text-(--muted-strong)">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
        </div>

        {/* Right: News + Press Kit & Typography Swatch */}
        <div className="flex flex-col justify-between border-l border-[rgba(237,239,245,0.12)] bg-[#05060A]/75 p-4">
          <div className="divide-y divide-[rgba(237,239,245,0.1)]">
            {nav.resources.items
              .filter((item) => item.id === "news" || item.id === "press-kit")
              .map((item) => {
                const Icon = ICON_MAP[item.id] ?? Sparkles;
                const isPressKit = item.id === "press-kit";
                return (
                  <Link
                    key={item.id}
                    href={item.href ?? "/#hero"}
                    onClick={onClose}
                    className="group block py-3 first:pt-1 last:pb-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[0.86rem] font-medium text-(--text) group-hover:text-(--ai-star)">
                        <Icon
                          size={14}
                          aria-hidden="true"
                          className={isPressKit ? "text-[#F43F5E]" : "text-(--ai-star)"}
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-widest text-(--muted)">
                        {item.meta}
                        <ArrowUpRight
                          size={12}
                          aria-hidden="true"
                          className="opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </span>
                    </div>
                    <p className="mt-1 text-[0.74rem] leading-snug text-(--muted-strong)">
                      {item.description}
                    </p>

                    {isPressKit && (
                      <div className="mt-2.5 flex items-center gap-2">
                        <span className="font-serif text-[0.86rem] italic text-(--ai-star)">
                          Aa
                        </span>
                        <span
                          className="h-3 w-3 rounded-[2px] border border-[rgba(237,239,245,0.3)] bg-[#05060A]"
                          title="#05060A"
                        />
                        <span className="h-3 w-3 rounded-[2px] bg-[#FFF4E0]" title="#FFF4E0" />
                        <span className="h-3 w-3 rounded-[2px] bg-[#22D3EE]" title="#22D3EE" />
                        <span className="h-3 w-3 rounded-[2px] bg-[#10B981]" title="#10B981" />
                        <span className="h-3 w-3 rounded-[2px] bg-[#F97316]" title="#F97316" />
                        <span className="h-3 w-3 rounded-[2px] bg-[#E11D48]" title="#E11D48" />
                      </div>
                    )}
                  </Link>
                );
              })}
          </div>

          {nav.resources.footerNote && (
            <p className="mt-3 border-t border-[rgba(237,239,245,0.1)] pt-2.5 font-mono text-[0.58rem] text-(--muted)">
              {nav.resources.footerNote}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
