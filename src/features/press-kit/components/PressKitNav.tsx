"use client";

import { useEffect, useState } from "react";
import { cn } from "@/shared/lib/utils";

interface PressKitNavProps {
  items: Array<{ id: string; label: string }>;
}

/** Sticky in-page anchor rail with scroll-spy. */
export function PressKitNav({ items }: PressKitNavProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Press kit sections"
      className="top-16 z-(--z-content) mt-2 border-y border-[rgba(237,239,245,0.12)] bg-[#05060A]/90 backdrop-blur-xl"
    >
      <ul className="mx-auto flex max-w-315 gap-1 overflow-x-auto px-4 py-2 sm:px-8">
        {items.map((item, idx) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "inline-flex h-8 items-center gap-2 rounded-[3px] px-3 font-mono text-[0.62rem] uppercase tracking-[0.12em] whitespace-nowrap transition-colors",
                active === item.id
                  ? "bg-[rgba(255,244,224,0.1)] text-ai-star"
                  : "text-(--muted-strong) hover:text-text"
              )}
            >
              <span className="text-[0.56rem] opacity-55">0{idx + 1}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
