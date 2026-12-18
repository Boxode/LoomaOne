"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Synchronizes Lenis smooth scrolling with GSAP ScrollTrigger on desktop.
 * Re-initializes cleanly on route transitions and keeps Lenis + ScrollTrigger limits
 * synchronized whenever dynamic content (Hero expansion, FAQ toggles, pins) changes page height.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const pathname = usePathname();
  const previousPathRef = useRef(pathname);

  // Route changes must land at the top instantly. Without this, the browser's smooth
  // scroll-behavior (or Lenis easing) animates the jump from the old scroll position upward.
  useEffect(() => {
    if (previousPathRef.current === pathname) return;
    previousPathRef.current = pathname;
    if (window.location.hash) return;

    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    window.dispatchEvent(
      new CustomEvent("looma:scroll-to", { detail: { top: 0, immediate: true } })
    );
    root.style.scrollBehavior = previous;
  }, [pathname]);

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    if (reducedQuery.matches || !desktopQuery.matches) return;

    let cancelled = false;
    let initialized = false;
    let cleanup: (() => void) | undefined;

    const initSmoothScroll = async () => {
      if (initialized || cancelled) return;
      initialized = true;
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);

      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      let lastHeight = document.documentElement.scrollHeight;
      let rafSyncId = 0;

      const syncScrollMetrics = () => {
        if (cancelled) return;
        const currentHeight = document.documentElement.scrollHeight;
        if (currentHeight !== lastHeight) {
          lastHeight = currentHeight;
          lenis.resize();
          if (ScrollTrigger.getAll().length > 0) {
            ScrollTrigger.refresh();
          }
          lastHeight = document.documentElement.scrollHeight;
        }
      };

      const scheduleSync = () => {
        if (rafSyncId) window.cancelAnimationFrame(rafSyncId);
        rafSyncId = window.requestAnimationFrame(syncScrollMetrics);
      };

      const onTriggerRefresh = () => {
        lenis.resize();
        lastHeight = document.documentElement.scrollHeight;
      };

      ScrollTrigger.addEventListener("refresh", onTriggerRefresh);

      const onExternalScrollTo = (event: Event) => {
        const custom = event as CustomEvent<{ top: number; immediate?: boolean }>;
        if (typeof custom.detail?.top !== "number") return;
        lenis.scrollTo(custom.detail.top, {
          force: Boolean(custom.detail.immediate),
          immediate: Boolean(custom.detail.immediate),
        });
      };
      window.addEventListener("looma:scroll-to", onExternalScrollTo);

      const resizeObserver = new ResizeObserver(scheduleSync);
      resizeObserver.observe(document.body);

      // Sync once after initial frame in case Hero/lazy content settled during dynamic import
      scheduleSync();

      cleanup = () => {
        if (rafSyncId) window.cancelAnimationFrame(rafSyncId);
        window.removeEventListener("looma:scroll-to", onExternalScrollTo);
        resizeObserver.disconnect();
        ScrollTrigger.removeEventListener("refresh", onTriggerRefresh);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };

    const onIntent = () => void initSmoothScroll();
    window.addEventListener("wheel", onIntent, { once: true, passive: true });
    window.addEventListener("scroll", onIntent, { once: true, passive: true });
    window.addEventListener("keydown", onIntent, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("wheel", onIntent);
      window.removeEventListener("scroll", onIntent);
      window.removeEventListener("keydown", onIntent);
      cleanup?.();
    };
  }, [pathname]);

  return <>{children}</>;
}
