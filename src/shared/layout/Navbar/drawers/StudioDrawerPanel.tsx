import { Film, Image as ImageIcon } from "lucide-react";
import type { SiteContent } from "@/features/landing/content";
import { LoomaStar } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";

interface Props {
  nav: SiteContent["nav"];
  isSpanish: boolean;
}

export function StudioDrawerPanel({ nav, isSpanish }: Props) {
  return (
    <div
      id="nav-studio-preview"
      role="dialog"
      aria-label={nav.studio.headline}
      className="relative mx-auto max-w-[780px] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.18)] bg-[#07090F]/97 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.96)] backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between border-b border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 px-5 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em]">
        <span className="text-(--ai-star)">{`05 // ${nav.studio.statusTag}`}</span>
        <span className="text-(--muted)">
          {isSpanish ? "VIDEO + IMAGEN IA" : "AI VIDEO + IMAGE"}
        </span>
      </div>

      <div className="grid grid-cols-[0.95fr_1.5fr]">
        {/* Left Editorial Rail */}
        <div className="flex flex-col justify-between bg-[#080A0F]/90 p-5">
          <div>
            <h3 className="font-serif text-[1.72rem] leading-[1.06] tracking-[-0.02em] text-(--text)">
              {nav.studio.headline}
            </h3>
            <p className="mt-3 text-[0.8rem] leading-relaxed text-(--muted-strong)">
              {nav.studio.description}
            </p>
          </div>

          <div className="mt-5 flex items-start gap-2 border-t border-[rgba(237,239,245,0.1)] pt-3.5 text-[0.72rem] leading-snug text-(--ai-star-soft)">
            <LoomaStar size={14} glow={false} className="mt-0.5" />
            <span>{nav.studio.subscriptionNote}</span>
          </div>
        </div>

        {/* Right Visual Stage: Sharp Instrument Viewfinder & Composition Frame */}
        <div className="grid grid-cols-2 divide-x divide-[rgba(237,239,245,0.1)] border-l border-[rgba(237,239,245,0.12)] bg-[#05060A]/80">
          {nav.studio.tracks.map((track) => {
            const isVideo = track.id === "video";
            return (
              <div key={track.id} className="flex flex-col justify-between p-4">
                <div>
                  <div
                    className={cn(
                      "relative h-[78px] overflow-hidden rounded-[4px] border border-[rgba(237,239,245,0.12)] bg-[#070910]",
                      isVideo
                        ? "bg-[radial-gradient(circle_at_70%_28%,rgba(124,58,237,0.22),rgba(5,6,10,0.96)_72%)]"
                        : "bg-[radial-gradient(circle_at_30%_35%,rgba(34,211,238,0.2),rgba(5,6,10,0.96)_72%)]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-2 top-2 h-2 w-2 border-l border-t border-[rgba(255,244,224,0.45)]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-2 top-2 h-2 w-2 border-r border-t border-[rgba(255,244,224,0.45)]"
                    />

                    {isVideo ? (
                      <div className="flex h-full flex-col justify-between p-2.5">
                        <div className="flex items-center justify-end">
                          <Film size={13} aria-hidden="true" className="text-(--ai-star)" />
                        </div>
                        <div className="space-y-1">
                          <div className="relative h-1 w-full bg-[rgba(237,239,245,0.12)]">
                            <div className="h-full w-[42%] bg-(--ai-star)" />
                            <span className="absolute left-[42%] top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-(--ai-star) shadow-[0_0_8px_var(--ai-star)]" />
                          </div>
                          <p className="whitespace-nowrap font-mono text-[0.54rem] tracking-wider text-(--muted-strong)">
                            {track.specs}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex h-full flex-col justify-between p-2.5">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-[rgba(237,239,245,0.08)]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 right-1/3 w-px bg-[rgba(237,239,245,0.08)]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[rgba(237,239,245,0.08)]"
                        />
                        <div className="relative flex items-center justify-end">
                          <ImageIcon size={13} aria-hidden="true" className="text-(--ai-star)" />
                        </div>
                        <p className="relative font-mono text-[0.55rem] tracking-[0.06em] text-(--muted-strong)">
                          {track.specs}
                        </p>
                      </div>
                    )}
                  </div>

                  <h4 className="mt-3 text-[0.88rem] font-medium text-(--text)">{track.title}</h4>
                  <p className="mt-1 text-[0.73rem] leading-snug text-(--muted-strong)">
                    {track.detail}
                  </p>
                </div>

                <ul className="mt-3 space-y-1 border-t border-[rgba(237,239,245,0.1)] pt-2.5">
                  {track.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-1.5 font-mono text-[0.58rem] text-(--muted)"
                    >
                      <span aria-hidden="true" className="h-1 w-1 bg-(--ai-star)" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
