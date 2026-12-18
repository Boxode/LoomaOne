import Image from "next/image";
import { logoPaths } from "../content";
import type { PressKitCopy } from "../content/copy.types";

const MARK = logoPaths("looma-one-launcher").svg;
const STAR = logoPaths("looma-star-starlight").svg;

/** Clear-space diagram: hatched margin = ¼ of the mark's width on every side. */
export function ClearSpaceDiagram({ copy }: { copy: PressKitCopy["usage"]["clearSpace"] }) {
  return (
    <div>
      <div
        className="relative mx-auto flex h-60 w-60 items-center justify-center border border-dashed border-[rgba(255,244,224,0.5)]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,244,224,0.1) 0 1px, transparent 1px 7px)",
        }}
      >
        <div className="relative flex h-40 w-40 items-center justify-center bg-[#05060A] outline outline-[rgba(237,239,245,0.28)]">
          <Image
            unoptimized
            src={MARK}
            alt=""
            aria-hidden="true"
            width={160}
            height={160}
            className="h-40 w-40"
          />
        </div>
        {[
          "top-2 left-1/2 -translate-x-1/2",
          "bottom-2 left-1/2 -translate-x-1/2",
          "left-2 top-1/2 -translate-y-1/2",
          "right-2 top-1/2 -translate-y-1/2",
        ].map((pos) => (
          <span key={pos} className={`absolute ${pos} font-mono text-[0.62rem] text-(--ai-star)`}>
            ¼
          </span>
        ))}
      </div>
      <p className="mt-4 text-center font-mono text-[0.62rem] uppercase tracking-[0.14em] text-(--muted)">
        {copy.label}
      </p>
    </div>
  );
}

export function MinSizeSpecimen({ copy }: { copy: PressKitCopy["usage"]["minSize"] }) {
  const rows = [
    { label: copy.digital, value: "24 px", size: 24 },
    { label: copy.print, value: "10 mm", size: 32 },
    { label: copy.app, value: "16 px", size: 16 },
  ];
  return (
    <div className="grid grid-cols-3 gap-px overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[rgba(237,239,245,0.16)]">
      {rows.map((row) => (
        <div key={row.label} className="flex flex-col items-center gap-4 bg-[#07090E] px-3 py-6">
          <div className="flex h-10 items-end">
            <Image
              unoptimized
              src={row.label === copy.app ? MARK : STAR}
              alt=""
              aria-hidden="true"
              width={row.size}
              height={row.size}
              style={{ width: row.size, height: row.size }}
            />
          </div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted)">
            {row.label}
          </p>
          <p className="font-serif text-[1.5rem] leading-none text-(--ai-star)">{row.value}</p>
        </div>
      ))}
    </div>
  );
}
