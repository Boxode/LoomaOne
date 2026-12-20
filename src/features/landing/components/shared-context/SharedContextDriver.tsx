"use client";

import { useEffect } from "react";

interface SharedContextDriverProps {
  sectionId: string;
}

/**
 * Delegated interaction driver for Section 3 ("Looma One" shared context).
 * Updates data-scenario, data-thread, and aria-pressed attributes on #shared-context
 * without hydrating the full SVG constellation & cards tree.
 */
export function SharedContextDriver({ sectionId }: SharedContextDriverProps) {
  useEffect(() => {
    const root = document.getElementById(sectionId);
    if (!root) return;

    const setScenario = (id: string) => {
      root.setAttribute("data-scenario", id);
      root.querySelectorAll<HTMLButtonElement>("[data-scenario-btn]").forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.scenarioBtn === id ? "true" : "false");
      });
    };

    const setThread = (id: string) => {
      root.setAttribute("data-thread", id);
      root.querySelectorAll<HTMLButtonElement>("button[data-thread-btn]").forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.threadBtn === id ? "true" : "false");
      });
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;
      const scenarioBtn = target.closest<HTMLButtonElement>("[data-scenario-btn]");
      if (scenarioBtn?.dataset.scenarioBtn) {
        setScenario(scenarioBtn.dataset.scenarioBtn);
        return;
      }
      const threadTrigger = target.closest<HTMLElement>("[data-thread-trigger]");
      if (threadTrigger?.dataset.threadTrigger) {
        setThread(threadTrigger.dataset.threadTrigger);
      }
    };

    const onPointerOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const threadTrigger = target?.closest<HTMLElement>("[data-thread-trigger]");
      if (threadTrigger?.dataset.threadTrigger) {
        setThread(threadTrigger.dataset.threadTrigger);
      }
    };

    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as Element | null;
      const threadTrigger = target?.closest<HTMLElement>("[data-thread-trigger]");
      if (threadTrigger?.dataset.threadTrigger) {
        setThread(threadTrigger.dataset.threadTrigger);
      }
    };

    root.addEventListener("click", onClick);
    root.addEventListener("mouseover", onPointerOver);
    root.addEventListener("focusin", onFocusIn);

    return () => {
      root.removeEventListener("click", onClick);
      root.removeEventListener("mouseover", onPointerOver);
      root.removeEventListener("focusin", onFocusIn);
    };
  }, [sectionId]);

  return null;
}
