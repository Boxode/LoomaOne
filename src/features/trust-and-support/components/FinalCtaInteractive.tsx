"use client";

import { useState, type FormEvent } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { LoomaStar } from "@/shared/ui";

interface FinalCtaInteractiveProps {
  rewindLabel: string;
  headline: string;
  subheadline: string;
  promptPlaceholder: string;
  primaryCta: string;
}

/**
 * Interactive orthogonal rewind bus + closing headline + Command Loom bar at page end.
 */
export function FinalCtaInteractive({
  rewindLabel,
  headline,
  subheadline,
  promptPlaceholder,
  primaryCta,
}: FinalCtaInteractiveProps) {
  const [boosted, setBoosted] = useState(false);
  const [finalPrompt, setFinalPrompt] = useState("");

  function handleFinalSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const heroInput = document.getElementById("hero-prompt-input") as HTMLInputElement | null;
    if (heroInput) {
      if (finalPrompt.trim()) {
        heroInput.value = finalPrompt.trim();
        heroInput.dispatchEvent(new Event("input", { bubbles: true }));
      }
      heroInput.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => heroInput.focus(), 450);
    } else {
      window.location.hash = "#hero";
    }
  }

  return (
    <>
      {/* Orthogonal Schematic Convergence Bus */}
      <div
        data-boosted={boosted}
        className="final-cta-signal-bus relative mt-8 flex w-full max-w-2xl flex-col items-center"
      >
        <svg
          viewBox="0 0 640 74"
          fill="none"
          aria-hidden="true"
          className="h-16 w-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="final-cta-signal-glow" x="-25%" y="-40%" width="150%" height="180%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Continuous orthogonal base traces directly connected into the star hub */}
          <path
            d="M 48 12 V 40 H 320 V 74"
            stroke="#22D3EE"
            strokeWidth="1.5"
            strokeOpacity={boosted ? 0.55 : 0.36}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 320 6 V 74"
            stroke="#10B981"
            strokeWidth="1.5"
            strokeOpacity={boosted ? 0.58 : 0.4}
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 592 12 V 40 H 320 V 74"
            stroke="#F97316"
            strokeWidth="1.5"
            strokeOpacity={boosted ? 0.55 : 0.36}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Synchronized luminous signal packets converging into the star box */}
          <g filter="url(#final-cta-signal-glow)">
            <path
              d="M 48 12 V 40 H 320 V 74"
              pathLength={100}
              stroke="#67E8F9"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="final-cta-wire-signal"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 320 6 V 74"
              pathLength={100}
              stroke="#6EE7B7"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="final-cta-wire-signal"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 592 12 V 40 H 320 V 74"
              pathLength={100}
              stroke="#FDBA74"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="final-cta-wire-signal"
              vectorEffect="non-scaling-stroke"
            />
          </g>

          {/* Origin emitter pads */}
          <rect
            x="42"
            y="6"
            width="12"
            height="12"
            stroke="#22D3EE"
            strokeOpacity="0.45"
            className="final-cta-pad-pulse"
          />
          <rect
            x="314"
            y="0"
            width="12"
            height="12"
            stroke="#10B981"
            strokeOpacity="0.45"
            className="final-cta-pad-pulse"
          />
          <rect
            x="586"
            y="6"
            width="12"
            height="12"
            stroke="#F97316"
            strokeOpacity="0.45"
            className="final-cta-pad-pulse"
          />

          <rect x="44" y="8" width="8" height="8" fill="#22D3EE" />
          <rect x="316" y="2" width="8" height="8" fill="#10B981" />
          <rect x="588" y="8" width="8" height="8" fill="#F97316" />

          {/* Convergence junction node & arrival terminal */}
          <circle
            cx="320"
            cy="40"
            r="3"
            fill="#080A0F"
            stroke="rgba(255,244,224,0.75)"
            strokeWidth="1.25"
          />
        </svg>

        <div className="relative z-10 -mt-[2px] flex items-center justify-center">
          <span
            aria-hidden="true"
            className="final-cta-halo pointer-events-none absolute inset-0 rounded-[5px] border border-[rgba(255,244,224,0.75)] shadow-[0_0_24px_rgba(255,244,224,0.65)] opacity-0"
          />
          <button
            type="button"
            onClick={() => setBoosted((prev) => !prev)}
            aria-pressed={boosted}
            aria-label={rewindLabel}
            className={cn(
              "final-cta-hub relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-[4px] border border-[rgba(255,244,224,0.42)] bg-[#080A0F] transition-colors duration-300",
              boosted && "border-[var(--ai-star)]"
            )}
          >
            <span className="final-cta-star inline-flex items-center justify-center">
              <LoomaStar size={20} glow />
            </span>
          </button>
        </div>
      </div>

      <h2
        id="final-cta-heading"
        className="mt-7 max-w-3xl font-serif text-[2.65rem] leading-[0.98] tracking-[-0.025em] text-[var(--text)] sm:text-[4.25rem]"
      >
        {headline}
      </h2>
      <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-[var(--muted-strong)] sm:text-[1.05rem]">
        {subheadline}
      </p>

      {/* Architectural Command Console matching Hero */}
      <form
        onSubmit={handleFinalSubmit}
        className="mt-8 flex w-full max-w-2xl flex-col gap-2 rounded-[4px] border border-[rgba(255,244,224,0.28)] bg-[#080A0F]/95 p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] sm:flex-row sm:items-center sm:pl-4"
      >
        <label htmlFor="final-prompt-input" className="sr-only">
          {promptPlaceholder}
        </label>
        <span
          aria-hidden="true"
          className="hidden shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[var(--ai-star)] sm:inline"
        >
          {"CMD >"}
        </span>
        <input
          id="final-prompt-input"
          type="text"
          value={finalPrompt}
          onChange={(e) => setFinalPrompt(e.target.value)}
          placeholder={promptPlaceholder}
          className="h-11 w-full bg-transparent px-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[3px] border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#05060A] shadow-[2px_2px_0_rgba(255,244,224,0.24)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <Sparkles size={14} aria-hidden="true" />
          <span>{primaryCta}</span>
        </button>
      </form>
    </>
  );
}
