import Image from "next/image";
import { useId } from "react";
import type { AppKey } from "@/features/landing/content";
import { PUBLIC_ASSETS } from "@/shared/lib/assets";
import { cn } from "@/shared/lib/utils";

interface LoomaStarProps {
  size?: number;
  className?: string;
  glow?: boolean;
}

/** Four-point sparkle motif shared across Looma One and its app emblems. */
export function LoomaStar({ size = 24, className, glow = true }: LoomaStarProps) {
  const id = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <radialGradient id={`star-core-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4E0" stopOpacity="1" />
          <stop offset="55%" stopColor="#FFF4E0" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFF4E0" stopOpacity="0" />
        </radialGradient>
      </defs>
      {glow && <circle cx="16" cy="16" r="14" fill={`url(#star-core-${id})`} opacity="0.28" />}
      <path
        d="M16 2C16.8 11.1 20.9 15.2 30 16C20.9 16.8 16.8 20.9 16 30C15.2 20.9 11.1 16.8 2 16C11.1 15.2 15.2 11.1 16 2Z"
        fill="#FFF4E0"
      />
      <circle cx="16" cy="16" r="2.1" fill="#FFF4E0" />
    </svg>
  );
}

interface AppEmblemProps {
  app: AppKey;
  size?: number;
  className?: string;
}

const APP_LOGO_SRC: Record<AppKey, string> = {
  docs: PUBLIC_ASSETS.brand.apps.docs,
  sheets: PUBLIC_ASSETS.brand.apps.sheets,
  slides: PUBLIC_ASSETS.brand.apps.slides,
};

/** Official Looma app icon (Docs, Sheets, Slides). */
export function AppEmblem({ app, size = 36, className }: AppEmblemProps) {
  return (
    <Image
      unoptimized
      src={APP_LOGO_SRC[app]}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      draggable={false}
      className={cn("shrink-0 object-contain select-none", className)}
      style={{ width: size, height: size }}
    />
  );
}

interface LoomaInstallerLogoProps {
  size?: number;
  className?: string;
}

/** Exclusive icon for the Looma One desktop installer (/apps/desktop & installer console). */
export function LoomaInstallerLogo({ size = 36, className }: LoomaInstallerLogoProps) {
  return (
    <Image
      unoptimized
      src={PUBLIC_ASSETS.brand.launcher.loomaOneLogo}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      draggable={false}
      className={cn("shrink-0 object-contain select-none", className)}
      style={{ width: size, height: size }}
    />
  );
}

/** Official icon for Looma PDF. */
export function LoomaPdfLogo({ size = 36, className }: LoomaInstallerLogoProps) {
  return (
    <Image
      unoptimized
      src={PUBLIC_ASSETS.brand.apps.pdf}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      draggable={false}
      className={cn("shrink-0 object-contain select-none", className)}
      style={{ width: size, height: size }}
    />
  );
}

/** Official icon for Argus Zero, the open-source GitHub security App from the Boxode team. */
export function ArgusZeroLogo({ size = 36, className }: LoomaInstallerLogoProps) {
  return (
    <Image
      unoptimized
      src={PUBLIC_ASSETS.brand.apps.argusZero}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      draggable={false}
      className={cn("shrink-0 object-contain select-none", className)}
      style={{ width: size, height: size }}
    />
  );
}

interface LoomaOneLogoProps {
  className?: string;
  compact?: boolean;
  size?: number;
}

/** Looma One primary web brand lockup combining the official brand SVG emblem and wordmark. */
export function LoomaOneLogo({ className, compact = false, size = 32 }: LoomaOneLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2 select-none leading-none", className)}>
      <Image
        unoptimized
        src={PUBLIC_ASSETS.brand.web.loomaOneBrandLogo}
        alt=""
        width={size}
        height={size}
        aria-hidden="true"
        draggable={false}
        className="block shrink-0 object-contain select-none"
        style={{ width: size, height: size }}
      />
      {!compact && (
        <span className="inline-flex translate-y-[2px] items-baseline gap-1.5 leading-none tracking-tight">
          <span className="font-serif text-[1.45rem] leading-none text-(--text)">Looma</span>{" "}
          <span className="font-mono text-[0.76rem] leading-none uppercase tracking-[0.18em] text-(--ai-star)">
            One
          </span>
        </span>
      )}
    </span>
  );
}
