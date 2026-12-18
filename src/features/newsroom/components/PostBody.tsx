import { Info } from "lucide-react";
import type { PostBlock } from "../content/types";
import { slugifyHeading } from "../lib/posts";

/** Allow-listed renderer: every block is plain React text, so content cannot inject markup. */
export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={idx}
                id={slugifyHeading(block.text)}
                className="scroll-mt-28 border-t border-[rgba(237,239,245,0.12)] pt-8 font-serif text-[1.85rem] leading-[1.1] tracking-[-0.015em] text-(--text) sm:text-[2.1rem]"
              >
                {block.text}
              </h2>
            );
          case "p":
            return (
              <p
                key={idx}
                className="text-[1.04rem] leading-[1.78] text-(--muted-strong) first:text-[1.14rem] first:text-(--text)"
              >
                {block.text}
              </p>
            );
          case "list": {
            const Tag = block.ordered ? "ol" : "ul";
            return (
              <Tag
                key={idx}
                className="space-y-3 text-[1.02rem] leading-[1.7] text-(--muted-strong)"
              >
                {block.items.map((item, i) => (
                  <li key={i} className="flex gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.2rem] w-6 shrink-0 font-mono text-[0.7rem] text-(--ai-star)"
                    >
                      {block.ordered ? String(i + 1).padStart(2, "0") : "▪"}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </Tag>
            );
          }
          case "quote":
            return (
              <figure
                key={idx}
                className="border-l-2 border-(--ai-star) bg-[rgba(255,244,224,0.04)] py-5 pr-6 pl-6"
              >
                <blockquote className="font-serif text-[1.5rem] leading-[1.28] tracking-[-0.01em] text-(--text) italic">
                  “{block.text}”
                </blockquote>
                {block.cite && (
                  <figcaption className="mt-3 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-(--muted)">
                    — {block.cite}
                  </figcaption>
                )}
              </figure>
            );
          case "callout":
            return (
              <aside
                key={idx}
                className="rounded-[6px] border border-[rgba(255,244,224,0.24)] bg-[#080A0F] p-5"
              >
                <p className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-(--ai-star)">
                  <Info size={13} aria-hidden="true" />
                  {block.label}
                </p>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-(--text)">{block.text}</p>
              </aside>
            );
          case "stats":
            return (
              <dl
                key={idx}
                className="grid grid-cols-1 divide-y divide-[rgba(237,239,245,0.12)] overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] sm:grid-cols-[repeat(auto-fit,minmax(0,1fr))] sm:divide-x sm:divide-y-0"
              >
                {block.items.map((item) => (
                  <div key={item.label} className="p-5">
                    <dd className="font-serif text-[2.6rem] leading-none tracking-tight text-(--ai-star) tabular-nums">
                      {item.value}
                    </dd>
                    <dt className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-(--muted)">
                      {item.label}
                    </dt>
                  </div>
                ))}
              </dl>
            );
        }
      })}
    </div>
  );
}
