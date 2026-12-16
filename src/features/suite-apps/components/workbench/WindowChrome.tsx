import { AppEmblem, LoomaInstallerLogo, LoomaPdfLogo } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";

interface WindowChromeProps {
  title: string;
  badge: string;
  badgeTone?: "docs" | "sheets" | "slides" | "pdf" | "star" | "neutral";
  app?: "docs" | "sheets" | "slides" | "pdf";
  rightControls?: React.ReactNode;
}

export function WindowChrome({
  title,
  badge,
  badgeTone = "neutral",
  app,
  rightControls,
}: WindowChromeProps) {
  const toneClasses = {
    docs: "border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#22D3EE]",
    sheets: "border-[#10B981]/35 bg-[#10B981]/10 text-[#A3E635]",
    slides: "border-[#F97316]/35 bg-[#F97316]/12 text-[#FB923C]",
    pdf: "border-[#FB7185]/35 bg-[#E11D48]/14 text-[#FDA4AF]",
    star: "border-[#FFF4E0]/35 bg-[#FFF4E0]/10 text-[#FFF4E0]",
    neutral: "border-[rgba(237,239,245,0.16)] bg-white/5 text-[var(--muted-strong)]",
  }[badgeTone];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.12)] bg-[#0A0C12] px-4 py-3 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
          <span className="h-2.5 w-2.5 border border-[rgba(237,239,245,0.28)] bg-[#141824]" />
          <span className="h-2.5 w-2.5 border border-[rgba(237,239,245,0.28)] bg-[#141824]" />
          <span className="h-2.5 w-2.5 border border-[rgba(237,239,245,0.28)] bg-[#141824]" />
        </div>
        {app === "pdf" ? (
          <LoomaPdfLogo size={22} />
        ) : app ? (
          <AppEmblem app={app} size={22} />
        ) : (
          <LoomaInstallerLogo size={22} />
        )}
        <span className="truncate font-mono text-xs tracking-tight text-[var(--text)]">
          ~/proyectos/bruma/{title}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {rightControls}
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em]",
            toneClasses
          )}
        >
          <span className="h-1.5 w-1.5 bg-current" aria-hidden="true" />
          <span>{badge}</span>
        </span>
      </div>
    </div>
  );
}
