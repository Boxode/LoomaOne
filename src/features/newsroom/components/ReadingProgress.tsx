"use client";

import { useEffect, useRef } from "react";

/** Thin top progress hairline driven by scroll position (no React re-renders). */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const el = document.getElementById(targetId);
      const bar = barRef.current;
      if (!el || !bar) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const ratio = total <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / total));
      bar.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-(--z-navbar) h-0.5">
      <div
        ref={barRef}
        className="h-full origin-left scale-x-0 bg-(--ai-star) shadow-[0_0_10px_rgba(255,244,224,0.6)]"
      />
    </div>
  );
}
