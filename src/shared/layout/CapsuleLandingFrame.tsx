"use client";

import { useEffect } from "react";

/** Observes #escritorio-capsule viewport entry and triggers the landing transition via data attribute. */
export function CapsuleLandingFrame() {
  useEffect(() => {
    const el = document.getElementById("escritorio-capsule");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          el.setAttribute("data-landed", "true");
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return null;
}
