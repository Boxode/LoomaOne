import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type LuminousButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "text-[#05060A] bg-[var(--ai-star)] border border-[rgba(255,244,224,0.8)] shadow-[0_0_32px_-6px_rgba(255,244,224,0.45),inset_0_1px_0_rgba(255,255,255,0.65)] hover:bg-[#FFF8EB] hover:shadow-[0_0_42px_-4px_rgba(255,244,224,0.65)] active:scale-[0.985]",
  secondary:
    "text-[var(--text)] liquid-glass border border-[var(--border-bright)] hover:border-[rgba(255,244,224,0.42)] hover:brightness-110 active:scale-[0.985]",
  ghost:
    "text-[var(--muted-strong)] border border-transparent hover:text-[var(--text)] hover:bg-[var(--surface)] active:scale-[0.985]",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "h-9 px-4 text-xs gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-[0.95rem] gap-2.5",
};

/** Luminous interactive button/link primitive with accessible focus states. */
export function LuminousButton({
  children,
  variant = "primary",
  size = "md",
  className,
  ...rest
}: LuminousButtonProps) {
  const shared = cn(
    "inline-flex items-center justify-center rounded-full font-medium tracking-[-0.01em] whitespace-nowrap cursor-pointer select-none",
    "transition-[background-color,border-color,box-shadow,transform,color] duration-[var(--duration-fast)] ease-[var(--ease-cosmic)]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...anchorProps } = rest;
    const isNativeAnchor =
      href.startsWith("#") ||
      href.startsWith("http") ||
      href.startsWith("looma:") ||
      "download" in anchorProps;
    if (isNativeAnchor) {
      return (
        <a href={href} className={shared} {...anchorProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={shared} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={shared} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
