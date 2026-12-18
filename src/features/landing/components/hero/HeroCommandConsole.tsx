import type { FormEvent } from "react";
import { RotateCcw } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { LoomaStar } from "@/shared/ui";
import type { HeroScriptedExample, SiteContent } from "../../content";
import type { HeroPhase } from "../../hooks/useHeroWeave";

interface HeroCommandConsoleProps {
  hero: SiteContent["hero"];
  phase: HeroPhase;
  telemetryText: string;
  promptInput: string;
  placeholder: string;
  showReset: boolean;
  activeExampleId: string;
  presetsSelectable: boolean;
  onPromptChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
  onSelectPreset: (example: HeroScriptedExample) => void;
}

/** Tactile "Command Loom" console: telemetry bar, prompt row and numbered preset strip. */
export function HeroCommandConsole({
  hero,
  phase,
  telemetryText,
  promptInput,
  placeholder,
  showReset,
  activeExampleId,
  presetsSelectable,
  onPromptChange,
  onSubmit,
  onReset,
  onSelectPreset,
}: HeroCommandConsoleProps) {
  return (
    <div className="mt-11 hidden w-full max-w-4xl md:block">
      <div className="relative overflow-hidden rounded-md border border-[rgba(255,244,224,0.24)] bg-[#080A0F]/92 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.92)] backdrop-blur-md">
        <div className="flex flex-col items-start justify-between gap-1.5 border-b border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-4 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] sm:flex-row sm:items-center">
          <span className="inline-flex items-center gap-2 text-ai-star">
            <LoomaStar size={12} glow={false} />
            <span>{hero.openSource.promptEyebrow}</span>
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-2 transition-colors duration-300",
              phase === "weaving" ? "text-[#67E8F9]" : "text-(--muted-strong)"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-2 w-2",
                phase === "weaving"
                  ? "bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]"
                  : phase === "done"
                    ? "bg-[#10B981]"
                    : "bg-muted"
              )}
            />
            <span aria-live="polite">{telemetryText}</span>
          </span>
        </div>

        <form
          onSubmit={onSubmit}
          data-weaving={phase === "weaving" ? "true" : "false"}
          className="flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:px-4 sm:py-3"
        >
          <label htmlFor="hero-prompt-input" className="sr-only">
            {hero.promptLabel}
          </label>
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <span aria-hidden="true" className="font-mono text-sm text-ai-star">
              &gt;_
            </span>
            <input
              id="hero-prompt-input"
              type="text"
              maxLength={160}
              value={promptInput}
              onChange={(event) => onPromptChange(event.target.value)}
              placeholder={placeholder}
              className="h-11 w-full min-w-0 bg-transparent text-[0.96rem] text-text placeholder:text-muted focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            {showReset && (
              <button
                type="button"
                onClick={onReset}
                aria-label={hero.promptResetLabel}
                title={hero.promptResetLabel}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[rgba(237,239,245,0.2)] bg-[#111520] text-(--muted-strong) transition-colors hover:border-text hover:text-text"
              >
                <RotateCcw size={15} aria-hidden="true" />
              </button>
            )}
            <button
              type="submit"
              className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[2px_2px_0px_rgba(255,244,224,0.3)] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-auto"
            >
              <span>{hero.promptSubmitLabel}</span>
            </button>
          </div>
        </form>

        <div
          role="group"
          aria-label="Ejemplos rápidos de instrucción"
          className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.1)] border-t border-[rgba(237,239,245,0.12)] bg-[#06070B] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {hero.examples.map((example, idx) => {
            const isSelected = activeExampleId === example.id && presetsSelectable;
            return (
              <button
                key={example.id}
                type="button"
                onClick={() => onSelectPreset(example)}
                aria-pressed={isSelected}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-2 px-4 py-2.5 text-left font-mono text-[0.72rem] transition-colors",
                  isSelected
                    ? "bg-[rgba(255,244,224,0.1)] text-ai-star"
                    : "text-(--muted-strong) hover:bg-white/3 hover:text-text"
                )}
              >
                <span className="truncate">{example.chipLabel}</span>
                <span className="shrink-0 text-[0.62rem] text-muted">0{idx + 1}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
