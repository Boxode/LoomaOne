import { cn } from "@/shared/lib/utils";

interface AvatarProps {
  name: string;
  src: string | null;
  size?: number;
  className?: string;
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = [...(parts[0] ?? "?")].slice(0, 1).concat([...(parts[1] ?? "")].slice(0, 1));
  return letters.join("").toUpperCase();
}

/** Round avatar with an initials fallback. `src` must already be run through `safeAvatarUrl`. */
export function Avatar({ name, src, size = 72, className }: AvatarProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[rgba(255,244,224,0.3)] bg-[#0E1220] font-serif text-(--ai-star)",
        className
      )}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- tiny user avatar from an allow-listed host
        <img
          src={src}
          alt=""
          width={size}
          height={size}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-hidden="true">{initialsOf(name)}</span>
      )}
    </span>
  );
}
