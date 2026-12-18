import type { AppPageData } from "@/features/suite-apps/content/apps";
import { AppPageWorkbench } from "../workbench";
import { SwissCross } from "./SwissCross";

interface Props {
  app: AppPageData;
  isSpanish: boolean;
}

export function ShowcaseInstrumentStage({ app, isSpanish }: Props) {
  return (
    <section
      aria-label={
        isSpanish ? "Entorno interactivo de aplicación" : "Interactive application workbench"
      }
      className="mx-auto max-w-315 px-5 pb-20 sm:px-8 sm:pb-28"
    >
      <div className="relative p-2 sm:p-3">
        <SwissCross className="absolute top-0 left-0" />
        <SwissCross className="absolute top-0 right-0" />
        <SwissCross className="absolute bottom-0 left-0" />
        <SwissCross className="absolute right-0 bottom-0" />

        <AppPageWorkbench workbench={app.workbench} />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-3 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted">
        <span>
          {isSpanish
            ? "INSTANCIA INTERACTIVA EN VIVO · SIN CUENTA"
            : "LIVE INTERACTIVE INSTANCE · NO ACCOUNT REQUIRED"}
        </span>
        <span>{app.metaLine}</span>
      </div>
    </section>
  );
}
