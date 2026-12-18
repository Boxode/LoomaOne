import type { CSSProperties } from "react";
import Image from "next/image";
import { Check, X } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { logoPaths } from "../content";
import type { PressKitCopy } from "../content/copy.types";

const MARK = logoPaths("looma-one-launcher").svg;

type DoId = PressKitCopy["usage"]["dos"][number]["id"];
type DontId = PressKitCopy["usage"]["donts"][number]["id"];

interface DemoSpec {
  bg: string;
  src: string;
  imgStyle?: CSSProperties;
  imgClass?: string;
  wrapClass?: string;
  background?: CSSProperties;
}

const DO_DEMOS: Record<DoId, DemoSpec> = {
  void: { bg: "bg-[#05060A]", src: MARK },
  paper: { bg: "bg-[#F2EFE9]", src: logoPaths("looma-star-ink").svg },
  space: { bg: "bg-[#05060A]", src: MARK, imgClass: "h-16 w-16" },
  size: { bg: "bg-[#05060A]", src: MARK, imgClass: "h-24 w-24" },
};

const DONT_DEMOS: Record<DontId, DemoSpec> = {
  stretch: { bg: "bg-[#05060A]", src: MARK, imgStyle: { transform: "scaleX(1.55) scaleY(0.8)" } },
  rotate: { bg: "bg-[#05060A]", src: MARK, imgStyle: { transform: "rotate(-24deg)" } },
  recolor: {
    bg: "bg-[#05060A]",
    src: MARK,
    imgStyle: { filter: "hue-rotate(150deg) saturate(1.8)" },
  },
  effects: {
    bg: "bg-[#05060A]",
    src: MARK,
    imgStyle: { filter: "drop-shadow(8px 10px 0 rgba(244,63,94,0.85)) blur(0.6px)" },
  },
  busy: {
    bg: "bg-[#05060A]",
    src: MARK,
    background: {
      backgroundImage:
        "repeating-linear-gradient(45deg,#F97316 0 10px,#22D3EE 10px 20px,#FB7185 20px 30px)",
    },
  },
  crop: {
    bg: "bg-[#05060A]",
    src: MARK,
    wrapClass: "overflow-hidden",
    imgStyle: { transform: "translate(34%, 22%) scale(1.25)" },
  },
  contrast: { bg: "bg-[#171A3C]", src: MARK, imgStyle: { opacity: 0.55 } },
  outline: {
    bg: "bg-[#05060A]",
    src: MARK,
    imgClass: "rounded-[28%] outline-2 outline-offset-4 outline-[#FB7185]",
  },
};

function Demo({ spec, tone }: { spec: DemoSpec; tone: "do" | "dont" }) {
  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] items-center justify-center",
        spec.bg,
        spec.wrapClass
      )}
      style={spec.background}
    >
      <Image
        unoptimized
        src={spec.src}
        alt=""
        aria-hidden="true"
        width={112}
        height={112}
        className={cn("h-24 w-24 object-contain", spec.imgClass)}
        style={spec.imgStyle}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full",
          tone === "do" ? "bg-[#10B981] text-[#05060A]" : "bg-[#F43F5E] text-[#05060A]"
        )}
      >
        {tone === "do" ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
      </span>
    </div>
  );
}

function RuleTile({
  title,
  detail,
  tone,
  spec,
}: {
  title: string;
  detail: string;
  tone: "do" | "dont";
  spec: DemoSpec;
}) {
  return (
    <article
      className={cn(
        "overflow-hidden rounded-[6px] border bg-[#080A0F]",
        tone === "do" ? "border-[rgba(16,185,129,0.32)]" : "border-[rgba(244,63,94,0.28)]"
      )}
    >
      <Demo spec={spec} tone={tone} />
      <div className="border-t border-[rgba(237,239,245,0.1)] p-4">
        <h4 className="text-[0.92rem] font-medium text-(--text)">{title}</h4>
        <p className="mt-1 text-[0.78rem] leading-relaxed text-(--muted-strong)">{detail}</p>
      </div>
    </article>
  );
}

export function DoTiles({ items }: { items: PressKitCopy["usage"]["dos"] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <RuleTile
          key={item.id}
          tone="do"
          title={item.title}
          detail={item.detail}
          spec={DO_DEMOS[item.id]}
        />
      ))}
    </div>
  );
}

export function DontTiles({ items }: { items: PressKitCopy["usage"]["donts"] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <RuleTile
          key={item.id}
          tone="dont"
          title={item.title}
          detail={item.detail}
          spec={DONT_DEMOS[item.id]}
        />
      ))}
    </div>
  );
}
