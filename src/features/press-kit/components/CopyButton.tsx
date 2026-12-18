"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface CopyButtonProps {
  text: string;
  label: string;
  copiedLabel: string;
  className?: string;
  /** Hide the text label and show only the icon (still exposed to assistive tech). */
  iconOnly?: boolean;
}

export function CopyButton({ text, label, copiedLabel, className, iconOnly }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable: fail silently.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={iconOnly ? (copied ? copiedLabel : label) : undefined}
      className={cn(
        "inline-flex h-9 cursor-pointer items-center gap-2 rounded-[3px] border border-[rgba(237,239,245,0.16)] bg-[#0A0D14] px-3.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted-strong) transition-colors hover:border-[rgba(255,244,224,0.4)] hover:text-(--ai-star)",
        className
      )}
    >
      {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
      {!iconOnly && <span aria-live="polite">{copied ? copiedLabel : label}</span>}
    </button>
  );
}
