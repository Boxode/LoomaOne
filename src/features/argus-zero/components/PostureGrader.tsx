"use client";

import { useState } from "react";
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { CONTROLS, gradeControls, type ControlId, type ControlState, type Grade } from "../data";
import type { ArgusZeroCopy } from "../content";
import { SeverityChip } from "./shared";

const INITIAL: Record<ControlId, ControlState> = {
  "review-required": true,
  "check-required": false,
  "secret-scanning": true,
  "push-protection": true,
  "stale-reviews": false,
  "force-push": true,
  "dependabot": true,
  "token-readonly": true,
  "workflows-approve": true,
  "deploy-keys": true,
  "webhooks-https": null,
  "codeowners": false,
  "security-policy": true,
};

const GRADE_COLOR: Record<Grade, string> = {
  A: "#34D399",
  B: "#25D3E9",
  C: "#FBBF24",
  D: "#FB923C",
  F: "#F87171",
};

/** Click cycle: passing → failing → not verified → passing. */
function next(state: ControlState): ControlState {
  return state === true ? false : state === false ? null : true;
}

const RING_R = 54;
const RING_C = 2 * Math.PI * RING_R;

/** The 13 audited controls as toggles, graded with the same weights and thresholds Argus Zero uses. */
export function PostureGrader({ copy }: { copy: ArgusZeroCopy["audit"] }) {
  const [states, setStates] = useState<Record<ControlId, ControlState>>(INITIAL);
  const { grade, score, verified } = gradeControls(states);
  const color = grade ? GRADE_COLOR[grade] : "rgba(237,239,245,0.4)";
  const pct = score === null ? 0 : Math.round(score * 100);

  return (
    <div className="grid overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] lg:grid-cols-[320px_1fr]">
      {/* Grade dial */}
      <div className="flex flex-col items-center border-b border-[rgba(237,239,245,0.1)] bg-[#0A0C12] p-6 lg:border-r lg:border-b-0">
        <p className="self-start font-mono text-[0.6rem] uppercase tracking-[0.14em] text-(--muted)">
          {copy.gradeLabel}
        </p>
        <div className="relative mt-4 h-44 w-44" aria-live="polite">
          <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle
              cx="64"
              cy="64"
              r={RING_R}
              fill="none"
              stroke="rgba(237,239,245,0.1)"
              strokeWidth="8"
            />
            <circle
              cx="64"
              cy="64"
              r={RING_R}
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeLinecap="butt"
              strokeDasharray={RING_C}
              strokeDashoffset={RING_C * (1 - (score ?? 0))}
              style={{
                transition: "stroke-dashoffset 0.6s cubic-bezier(0.22,1,0.36,1), stroke 0.3s",
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {grade ? (
              <>
                <span
                  className="font-serif text-[4.2rem] leading-none transition-colors"
                  style={{ color }}
                >
                  {grade}
                </span>
                <span className="mt-1 font-mono text-[0.66rem] text-(--muted-strong)">{pct} %</span>
              </>
            ) : (
              <span className="px-4 text-center font-mono text-[0.7rem] uppercase tracking-[0.1em] text-(--muted-strong)">
                {copy.noGrade}
              </span>
            )}
          </div>
        </div>

        <dl className="mt-5 w-full space-y-1.5 font-mono text-[0.66rem]">
          <div className="flex justify-between gap-3">
            <dt className="uppercase tracking-[0.1em] text-(--muted)">{copy.scoreLabel}</dt>
            <dd className="text-(--text)">{score === null ? "—" : `${pct} %`}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="uppercase tracking-[0.1em] text-(--muted)">{copy.verifiedLabel}</dt>
            <dd className="text-(--text)">
              {verified} / {CONTROLS.length}
            </dd>
          </div>
        </dl>

        {grade === null && (
          <p className="mt-4 border border-[#FBBF24]/35 bg-[#FBBF24]/8 px-3 py-2 text-[0.74rem] leading-snug text-[#FCD34D]">
            {copy.noGradeHint}
          </p>
        )}

        <p className="mt-5 w-full text-[0.7rem] leading-relaxed text-(--muted)">{copy.weights}</p>
        <p className="mt-1 w-full text-[0.7rem] leading-relaxed text-(--muted)">
          {copy.thresholds}
        </p>
      </div>

      {/* Controls */}
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.1)] bg-[#0A0C12] px-4 py-2.5">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted)">
            {copy.cycleHint}
          </span>
          <button
            type="button"
            onClick={() => setStates(INITIAL)}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-(--muted-strong) transition-colors hover:text-(--text)"
          >
            <RotateCcw size={12} aria-hidden="true" />
            {copy.reset}
          </button>
        </div>
        <ul className="divide-y divide-[rgba(237,239,245,0.08)]">
          {CONTROLS.map((control) => {
            const state = states[control.id];
            const label =
              state === true
                ? copy.states.ok
                : state === false
                  ? copy.states.fail
                  : copy.states.unknown;
            return (
              <li key={control.id}>
                <button
                  type="button"
                  onClick={() =>
                    setStates((prev) => ({ ...prev, [control.id]: next(prev[control.id]) }))
                  }
                  className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-white/3"
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center border transition-colors",
                      state === true && "border-[#34D399]/45 bg-[#34D399]/10 text-[#6EE7B7]",
                      state === false && "border-[#F87171]/45 bg-[#F87171]/10 text-[#FCA5A5]",
                      state === null &&
                        "border-[rgba(237,239,245,0.22)] border-dashed text-(--muted)"
                    )}
                  >
                    {state === true ? (
                      <CheckCircle2 size={14} aria-hidden="true" />
                    ) : state === false ? (
                      <XCircle size={14} aria-hidden="true" />
                    ) : (
                      <HelpCircle size={14} aria-hidden="true" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-[0.84rem] leading-snug text-(--text)">
                    {copy.controls[control.id]}
                  </span>
                  <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.08em] text-(--muted) sm:inline">
                    {label}
                  </span>
                  <SeverityChip severity={control.severity} label={control.severity} />
                  <span className="sr-only">{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
