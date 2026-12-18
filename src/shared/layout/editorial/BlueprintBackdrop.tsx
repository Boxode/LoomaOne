interface BlueprintBackdropProps {
  /** Tailwind height utility for the grid band, e.g. `h-[560px]`. */
  heightClass?: string;
}

/** Orthogonal 72px drafting grid behind page headers. */
export function BlueprintBackdrop({ heightClass = "h-[560px]" }: BlueprintBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 -z-10 opacity-[0.04] ${heightClass}`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(237,239,245,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.7) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        maskImage: "linear-gradient(to bottom, #000 55%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent)",
      }}
    />
  );
}
