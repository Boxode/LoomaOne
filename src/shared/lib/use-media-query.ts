"use client";

import { useSyncExternalStore } from "react";

/** Subscribes to a CSS media query safely without synchronous effect state updates. */
export function useMediaQuery(query: string, serverFallback = false): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => {
      if (typeof window === "undefined") return serverFallback;
      return window.matchMedia(query).matches;
    },
    () => serverFallback
  );
}
