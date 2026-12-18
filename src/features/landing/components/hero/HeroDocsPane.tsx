import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AppEmblem } from "@/shared/ui";
import type { HeroScriptedExample } from "../../content";
import { cn } from "@/shared/lib/utils";

function sliceChars(text: string, ratio: number): string {
  if (ratio >= 1) return text;
  if (ratio <= 0) return "";
  return text.slice(0, Math.max(1, Math.floor(text.length * ratio)));
}

interface HeroDocsPaneProps {
  example: HeroScriptedExample;
  showFull: boolean;
  /** 0..1 generation progress of the Docs stream. */
  progress: number;
}

export function HeroDocsPane({
  example,
  showFull,
  progress: effectiveDocsProgress,
}: HeroDocsPaneProps) {
  const docsDone = showFull && effectiveDocsProgress >= 1;
  const fullDocsHeading = example.docs.heading;
  const headingRatio = Math.min(1, effectiveDocsProgress / 0.25);
  const lineRatios = [
    Math.max(0, Math.min(1, (effectiveDocsProgress - 0.22) / 0.26)),
    Math.max(0, Math.min(1, (effectiveDocsProgress - 0.46) / 0.26)),
    Math.max(0, Math.min(1, (effectiveDocsProgress - 0.7) / 0.3)),
  ];

  return (
    <div
      className={cn(
        "relative min-w-0 flex flex-col justify-between border-t-2 border-t-[#22D3EE] p-5 transition-all duration-500",
        showFull ? "min-h-[270px]" : "min-h-[164px]"
      )}
    >
      {/* Top-edge completion glow bar & subtle light bloom */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 transition-opacity duration-500",
          docsDone ? "opacity-100" : "opacity-0"
        )}
      >
        <div className="mx-auto h-[2px] w-3/4 bg-linear-to-r from-transparent via-[#67E8F9] to-transparent shadow-[0_0_16px_2px_rgba(34,211,238,0.85)]" />
        <div className="h-14 w-full bg-linear-to-b from-[#22D3EE]/16 via-[#22D3EE]/5 to-transparent" />
      </div>

      <div className="relative min-w-0">
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(237,239,245,0.09)] pb-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <AppEmblem app="docs" size={26} />
            <div className="min-w-0">
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-(--text)">
                Looma Docs
              </p>
              <p className="truncate font-mono text-[0.64rem] text-[#22D3EE]">
                {example.docs.fileName}
              </p>
            </div>
          </div>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] transition-colors",
              docsDone ? "text-[#67E8F9]" : "text-(--muted)"
            )}
          >
            {docsDone && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]"
              />
            )}
            <span>{showFull ? (effectiveDocsProgress < 1 ? "ESCRIBIENDO" : "LISTO") : "01"}</span>
          </span>
        </div>

        {!showFull ? (
          <p className="mt-4 text-xs leading-relaxed text-(--muted-strong)">
            Documento vivo listo para redactar estructura, tono y citas sincronizadas desde Sheets.
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            <p className="font-serif text-[1.32rem] leading-tight text-(--text)">
              {sliceChars(fullDocsHeading, headingRatio)}
              {effectiveDocsProgress > 0 && effectiveDocsProgress < 0.25 && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#22D3EE] align-middle"
                />
              )}
            </p>
            <ul className="space-y-1.5 text-[0.79rem] leading-relaxed text-(--muted-strong)">
              {example.docs.lines.map((line, idx) => {
                const text = sliceChars(line, lineRatios[idx] ?? 0);
                if (!text) return null;
                const isTypingThisLine = lineRatios[idx] > 0 && lineRatios[idx] < 1;
                return (
                  <li key={`${idx}-${line}`} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#22D3EE]" />
                    <span>
                      {text}
                      {isTypingThisLine && (
                        <span
                          aria-hidden="true"
                          className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-(--ai-star) align-middle"
                        />
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[rgba(237,239,245,0.08)] pt-2.5 font-mono text-[0.63rem]">
        <span className="text-(--muted)">.ldoc / .docx</span>
        <Link
          href="/apps/docs"
          className="inline-flex items-center gap-1 text-[#22D3EE] transition-opacity hover:opacity-75"
        >
          <span>Abrir módulo</span>
          <ArrowUpRight size={11} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
