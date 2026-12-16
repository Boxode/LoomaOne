export type QualityTier = "high" | "medium" | "low";

interface NavigatorExtended extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
  getBattery?: () => Promise<{
    charging: boolean;
    level: number;
  }>;
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGL2RenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * Detects runtime graphics tier cleanly across desktop, mobile, battery saver,
 * and prefers-reduced-motion without blocking initial paint.
 */
export async function detectQualityTier(): Promise<QualityTier> {
  if (typeof window === "undefined") return "low";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "low";
  }

  if (window.innerWidth < 768) {
    return "low";
  }

  const nav = navigator as NavigatorExtended;

  if (nav.connection?.saveData) {
    return "low";
  }

  if (!hasWebGLSupport()) {
    return "low";
  }

  try {
    if (nav.getBattery) {
      const battery = await nav.getBattery();
      if (!battery.charging && battery.level < 0.2) {
        return "low";
      }
    }
  } catch {
    // Battery API may reject or be restricted; ignore safely.
  }

  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 8;

  if (cores <= 4 || memory <= 4 || window.innerWidth < 1100) {
    return "medium";
  }

  return "high";
}

export const TIER_PARTICLE_COUNT: Record<QualityTier, number> = {
  high: 20000,
  medium: 6000,
  low: 0,
};

export const TIER_DPR: Record<QualityTier, [number, number]> = {
  high: [1, 2],
  medium: [1, 1.5],
  low: [1, 1],
};
