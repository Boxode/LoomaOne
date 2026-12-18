"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/shared/lib/use-media-query";
import { ORBIT_INITIAL_THETA, type PlanetOrbHandle } from "../lib/planet-orbit";

const DESKTOP_NORMAL_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

interface TriggerRange {
  start: number;
  end: number;
}

/** Scroll progress (0..1) each stop jumps to when its tab is clicked. */
const STOP_PROGRESS_TARGETS = [0.12, 0.5, 0.86] as const;

/**
 * GSAP ScrollTrigger pin for the desktop journey: maps scroll progress to the active stop
 * (with hysteresis), the progress bar and the orbital planet angle. GSAP is lazy-loaded on the
 * first scroll intent so it never blocks first paint.
 */
export function useJourneyPinnedStage() {
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<PlanetOrbHandle | null>(null);
  const triggerRef = useRef<TriggerRange | null>(null);
  const activeStopRef = useRef(0);
  const jumpLockRef = useRef<{ active: boolean; timer: number | null }>({
    active: false,
    timer: null,
  });
  const [activeStop, setActiveStop] = useState(0);

  /** Maps overall 0..1 scroll progress inside Section 2 into 3 continuous 360-deg orbits (zero snap-back between stops). */
  const syncOrbToProgress = (progress: number) => {
    const p = Math.max(0, Math.min(1, progress));
    const theta = ORBIT_INITIAL_THETA + p * Math.PI * 6;
    orbitRef.current?.setOrbitAngle(theta);
  };
  const desktopEnabled = useMediaQuery(DESKTOP_NORMAL_QUERY);

  useEffect(() => {
    if (!desktopEnabled) {
      return;
    }

    let cancelled = false;
    let initialized = false;
    let revertFn: (() => void) | undefined;
    const lockState = jumpLockRef.current;

    const updateProgressBar = (progress: number) => {
      const bar = progressBarRef.current;
      if (!bar) return;
      const ratio = Math.max(0.08, Math.min(1, progress));
      bar.style.transform = `scaleX(${ratio})`;
    };

    const resolveStopWithHysteresis = (progress: number, current: number): number => {
      if (current === 0) {
        if (progress >= 0.68) return 2;
        if (progress >= 0.35) return 1;
        return 0;
      }
      if (current === 1) {
        if (progress >= 0.68) return 2;
        if (progress <= 0.3) return 0;
        return 1;
      }
      if (progress <= 0.3) return 0;
      if (progress <= 0.63) return 1;
      return 2;
    };

    const initScrollPin = async () => {
      if (initialized || cancelled) return;
      initialized = true;
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = pinContainerRef.current;
        if (!el) return;

        const st = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "+=270%",
          pin: true,
          scrub: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (lockState.active) return;
            updateProgressBar(self.progress);
            syncOrbToProgress(self.progress);
            const next = resolveStopWithHysteresis(self.progress, activeStopRef.current);
            if (next !== activeStopRef.current) {
              activeStopRef.current = next;
              setActiveStop(next);
            }
          },
        });

        triggerRef.current = st;

        return () => {
          triggerRef.current = null;
          st.kill();
        };
      });

      revertFn = () => {
        mm.revert();
      };
    };

    const onScrollIntent = () => {
      void initScrollPin();
    };

    window.addEventListener("scroll", onScrollIntent, { once: true, passive: true });
    window.addEventListener("wheel", onScrollIntent, { once: true, passive: true });
    window.addEventListener("keydown", onScrollIntent, { once: true });

    return () => {
      cancelled = true;
      if (lockState.timer !== null) {
        window.clearTimeout(lockState.timer);
        lockState.timer = null;
      }
      lockState.active = false;
      window.removeEventListener("scroll", onScrollIntent);
      window.removeEventListener("wheel", onScrollIntent);
      window.removeEventListener("keydown", onScrollIntent);
      revertFn?.();
    };
  }, [desktopEnabled]);

  function jumpToStop(index: number) {
    const targetProgress = STOP_PROGRESS_TARGETS[index] ?? 0.12;
    activeStopRef.current = index;
    setActiveStop(index);
    syncOrbToProgress(targetProgress);

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${targetProgress})`;
    }

    const trigger = triggerRef.current;
    if (!trigger) return;

    const lock = jumpLockRef.current;
    if (lock.timer !== null) {
      window.clearTimeout(lock.timer);
    }
    lock.active = true;

    const targetScroll = trigger.start + (trigger.end - trigger.start) * targetProgress;
    const isInsidePinRange =
      window.scrollY >= trigger.start - 48 && window.scrollY <= trigger.end + 48;

    if (isInsidePinRange) {
      // Stage is fixed in viewport: sync Lenis + scroll position immediately with zero jump
      window.dispatchEvent(
        new CustomEvent("looma:scroll-to", { detail: { top: targetScroll, immediate: true } })
      );
      window.scrollTo({ top: targetScroll, behavior: "instant" });
      lock.timer = window.setTimeout(() => {
        lock.active = false;
        lock.timer = null;
      }, 180);
    } else {
      window.dispatchEvent(
        new CustomEvent("looma:scroll-to", { detail: { top: targetScroll, immediate: false } })
      );
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
      lock.timer = window.setTimeout(() => {
        lock.active = false;
        lock.timer = null;
      }, 750);
    }
  }

  return { desktopEnabled, pinContainerRef, progressBarRef, orbitRef, activeStop, jumpToStop };
}
