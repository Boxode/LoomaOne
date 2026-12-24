"use client";

import { useSyncExternalStore } from "react";
import { CheckCircle2, MinusCircle, XCircle } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import type { CheckResult, RuleSeverity } from "../data";

/** Brand cyan taken from the Argus Zero logo. */
export const ACCENT = "#25D3E9";
export const REPO_URL = "https://github.com/Boxode/argus-zero";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
}

export const SEVERITY_CHIP: Record<RuleSeverity, string> = {
  high: "border-[#F87171]/40 bg-[#F87171]/10 text-[#FCA5A5]",
  medium: "border-[#FBBF24]/40 bg-[#FBBF24]/10 text-[#FCD34D]",
  low: "border-[#7DD3FC]/35 bg-[#7DD3FC]/8 text-[#7DD3FC]",
  varies: "border-[rgba(237,239,245,0.26)] bg-white/4 text-(--muted-strong)",
};

export function SeverityChip({ severity, label }: { severity: RuleSeverity; label: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center border px-1.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.1em]",
        SEVERITY_CHIP[severity]
      )}
    >
      {label}
    </span>
  );
}

export const RESULT_STYLE: Record<
  CheckResult,
  { text: string; border: string; bg: string; dot: string; Icon: typeof XCircle }
> = {
  failure: {
    text: "text-[#FCA5A5]",
    border: "border-[#F87171]/45",
    bg: "bg-[#F87171]/10",
    dot: "bg-[#F87171]",
    Icon: XCircle,
  },
  neutral: {
    text: "text-[#FCD34D]",
    border: "border-[#FBBF24]/45",
    bg: "bg-[#FBBF24]/10",
    dot: "bg-[#FBBF24]",
    Icon: MinusCircle,
  },
  success: {
    text: "text-[#6EE7B7]",
    border: "border-[#34D399]/45",
    bg: "bg-[#34D399]/10",
    dot: "bg-[#34D399]",
    Icon: CheckCircle2,
  },
};

export function ResultPill({ result, label }: { result: CheckResult; label: string }) {
  const style = RESULT_STYLE[result];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.1em]",
        style.border,
        style.bg,
        style.text
      )}
    >
      <style.Icon size={13} aria-hidden="true" />
      {label}
    </span>
  );
}

/** Accessible on/off switch used by the simulators. */
export function Switch({
  checked,
  onChange,
  label,
  hint,
  mono = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint: string;
  mono?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="group flex w-full cursor-pointer items-start gap-3 border border-[rgba(237,239,245,0.12)] bg-[#0B0E14] px-3 py-2.5 text-left transition-colors hover:border-[rgba(237,239,245,0.3)]"
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative mt-0.5 h-4 w-8 shrink-0 border transition-colors",
          checked
            ? "border-[#25D3E9] bg-[#25D3E9]/25"
            : "border-[rgba(237,239,245,0.28)] bg-transparent"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-2.5 w-2.5 transition-all",
            checked ? "left-[18px] bg-[#25D3E9]" : "left-0.5 bg-(--muted)"
          )}
        />
      </span>
      <span className="min-w-0">
        <span className={cn("block text-[0.8rem] text-(--text)", mono && "font-mono")}>
          {label}
        </span>
        <span className="mt-0.5 block text-[0.72rem] leading-snug text-(--muted)">{hint}</span>
      </span>
    </button>
  );
}
