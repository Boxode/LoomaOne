export function SwissCross({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono text-[0.7rem] leading-none text-[rgba(237,239,245,0.34)] ${className}`}
    >
      +
    </span>
  );
}
