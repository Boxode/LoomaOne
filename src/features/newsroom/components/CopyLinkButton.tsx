"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

export function CopyLinkButton({ label, copiedLabel }: { label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable (insecure context / denied): fail silently.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[3px] border border-[rgba(237,239,245,0.16)] bg-[#0A0D14] px-3.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted-strong) transition-colors hover:border-[rgba(255,244,224,0.4)] hover:text-(--ai-star)"
    >
      {copied ? <Check size={12} aria-hidden="true" /> : <Link2 size={12} aria-hidden="true" />}
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
