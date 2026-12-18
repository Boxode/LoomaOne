import * as THREE from "three";

export function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Generates a smooth radial glow texture in memory (zero network asset overhead)
 * mirroring the luminous core halo of the official Looma One star emblem.
 */
export function createRadialGlowTexture(
  innerHex: string,
  midHex: string
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, innerHex);
  grad.addColorStop(0.28, midHex);
  grad.addColorStop(0.62, "rgba(255, 244, 224, 0.12)");
  grad.addColorStop(1, "rgba(255, 244, 224, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a razor-sharp 4-point optical lens flare / starburst texture.
 */
export function createStarburstTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  ctx.clearRect(0, 0, size, size);

  // Horizontal flare beam
  const hGrad = ctx.createLinearGradient(0, half, size, half);
  hGrad.addColorStop(0, "rgba(255, 244, 224, 0)");
  hGrad.addColorStop(0.45, "rgba(255, 244, 224, 0.35)");
  hGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.95)");
  hGrad.addColorStop(0.55, "rgba(255, 244, 224, 0.35)");
  hGrad.addColorStop(1, "rgba(255, 244, 224, 0)");
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, half - 2, size, 4);

  // Vertical flare beam
  const vGrad = ctx.createLinearGradient(half, 0, half, size);
  vGrad.addColorStop(0, "rgba(255, 244, 224, 0)");
  vGrad.addColorStop(0.45, "rgba(255, 244, 224, 0.35)");
  vGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.95)");
  vGrad.addColorStop(0.55, "rgba(255, 244, 224, 0.35)");
  vGrad.addColorStop(1, "rgba(255, 244, 224, 0)");
  ctx.fillStyle = vGrad;
  ctx.fillRect(half - 2, 0, 4, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}
