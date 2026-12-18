import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AppPageData } from "@/features/suite-apps/content/apps";

interface Props {
  app: AppPageData;
}

export function ShowcaseSpecLedger({ app }: Props) {
  return (
    <section className="mx-auto max-w-315 px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p
            className="font-mono text-xs uppercase tracking-[0.16em]"
            style={{ color: app.accentHex }}
          >
            {app.architectureSection.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-text">
            {app.architectureSection.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-(--muted-strong) sm:text-base">
            {app.architectureSection.description}
          </p>
          <div className="mt-7">
            <Link
              href={app.architectureSection.memoryLinkHref}
              className="inline-flex items-center gap-2 border-b border-current pb-1 font-mono text-xs uppercase tracking-[0.12em] transition-opacity hover:opacity-75"
              style={{ color: app.accentHex }}
            >
              <span>{app.architectureSection.memoryLinkLabel}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border-t-2 border-text">
            {app.architectureSection.specs.map((spec, idx) => (
              <div
                key={spec.label}
                className="grid grid-cols-[44px_1fr] items-baseline gap-4 border-b border-[rgba(237,239,245,0.14)] py-5 sm:grid-cols-[56px_220px_1fr]"
              >
                <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                <span className="font-mono text-xs uppercase tracking-widest text-(--muted-strong)">
                  {spec.label}
                </span>
                <span className="col-start-2 text-base font-medium text-text sm:col-start-3 sm:text-right">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
