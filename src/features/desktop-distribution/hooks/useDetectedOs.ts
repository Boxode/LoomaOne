"use client";

import { useSyncExternalStore } from "react";
import { detectDesktopOs, readNavigatorSignals, type DetectedOs } from "../lib/platform-detect";

const subscribe = () => () => {};
const getServerSnapshot = (): DetectedOs | "pending" => "pending";

// Returns a primitive string, so repeated calls yield a stable snapshot.
function getSnapshot(): DetectedOs {
  return detectDesktopOs(readNavigatorSignals());
}

/**
 * Client OS detection that is hydration-safe: renders `"pending"` on the server and during
 * hydration, then the real value, with no flash of the wrong recommendation.
 */
export function useDetectedOs(): DetectedOs | "pending" {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
