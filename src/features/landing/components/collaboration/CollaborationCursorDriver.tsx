"use client";

import { useEffect } from "react";

interface CollaborationCursorDriverProps {
  sectionId: string;
}

/**
 * Tiny client island that drives collaborative cursor positions via data-collab-step
 * while keeping Section 4 markup 100% Server-rendered. Pauses offscreen or reduced-motion.
 */
export function CollaborationCursorDriver({ sectionId }: CollaborationCursorDriverProps) {
  useEffect(() => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      el.setAttribute("data-collab-step", "0");
      return;
    }

    let step = 0;
    let timer: number | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible && timer === undefined) {
          timer = window.setInterval(() => {
            step = (step + 1) % 3;
            el.setAttribute("data-collab-step", String(step));
          }, 2400);
        } else if (!visible && timer !== undefined) {
          window.clearInterval(timer);
          timer = undefined;
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer !== undefined) window.clearInterval(timer);
    };
  }, [sectionId]);

  return null;
}
