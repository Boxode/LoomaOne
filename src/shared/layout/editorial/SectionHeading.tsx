interface SectionHeadingProps {
  code: string;
  title: string;
  description?: string;
  id?: string;
  accentHex?: string;
}

/** Numbered section header used across long editorial pages (press kit, guides). */
export function SectionHeading({ code, title, description, id, accentHex }: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-4 border-t border-[rgba(237,239,245,0.14)] pt-8 pb-8 lg:flex-row lg:items-end">
      <div>
        <p
          className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-(--ai-star)"
          style={accentHex ? { color: accentHex } : undefined}
        >
          {code}
        </p>
        <h2
          id={id}
          className="mt-2 font-serif text-[2rem] leading-[1.04] tracking-[-0.02em] text-(--text) sm:text-[2.6rem]"
        >
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-[58ch] text-sm leading-relaxed text-(--muted-strong)">{description}</p>
      )}
    </div>
  );
}
