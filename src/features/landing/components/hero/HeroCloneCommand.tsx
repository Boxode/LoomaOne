"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface HeroCloneCommandProps {
  command: string;
  copyLabel: string;
  copiedLabel: string;
}

/** Tactile terminal `git clone` keycap with one-click copy — the hero's open-source signature. */
export function HeroCloneCommand({ command, copyLabel, copiedLabel }: HeroCloneCommandProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      return;
    }
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`${copied ? copiedLabel : copyLabel}: ${command}`}
      className="group inline-flex max-w-full cursor-pointer items-center gap-2.5 rounded-[3px] border border-[rgba(237,239,245,0.18)] bg-[#080A0F]/90 py-1.5 pl-3 pr-1.5 font-mono text-[0.7rem] text-[var(--muted-strong)] transition-colors duration-200 hover:border-[rgba(255,244,224,0.4)] hover:text-[var(--text)]"
    >
      <span aria-hidden="true" className="text-[#10B981]">
        $
      </span>
      <span className="truncate">{command}</span>
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] border transition-colors duration-200",
          copied
            ? "border-[#10B981]/60 bg-[#10B981]/15 text-[#6EE7B7]"
            : "border-[rgba(237,239,245,0.14)] bg-[#111520] text-[var(--muted-strong)] group-hover:text-[var(--ai-star)]"
        )}
      >
        {copied ? <Check size={12} /> : <Copy size={12} />}
      </span>
      <span className="sr-only" role="status">
        {copied ? copiedLabel : ""}
      </span>
    </button>
  );
}
