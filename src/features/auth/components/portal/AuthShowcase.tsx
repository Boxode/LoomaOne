import Link from "next/link";
import { ArrowUpRight, Coins, Sparkles } from "lucide-react";
import { AppEmblem, LoomaInstallerLogo, LoomaPdfLogo } from "@/shared/ui";

interface AuthShowcaseProps {
  isSignup: boolean;
  isSpanish: boolean;
}

const HEADLINE_SHADOW =
  "0 2px 14px rgba(5, 6, 10, 0.96), 0 4px 32px rgba(5, 6, 10, 0.92), 0 0 6px rgba(5, 6, 10, 0.85)";
const COPY_SHADOW = "0 2px 12px rgba(5, 6, 10, 0.96), 0 0 24px rgba(5, 6, 10, 0.88)";

function Headline({ isSignup, isSpanish }: AuthShowcaseProps) {
  if (isSignup) {
    return isSpanish ? (
      <>
        Un solo universo para <span className="italic text-ai-star">crear sin límites.</span>
      </>
    ) : (
      <>
        One universe to <span className="italic text-ai-star">create without limits.</span>
      </>
    );
  }
  return isSpanish ? (
    <>
      Bienvenido de vuelta a <span className="italic text-ai-star">Looma One.</span>
    </>
  ) : (
    <>
      Welcome back to <span className="italic text-ai-star">Looma One.</span>
    </>
  );
}

function getSubheadline({ isSignup, isSpanish }: AuthShowcaseProps): string {
  if (isSignup) {
    return isSpanish
      ? "Conecta Looma Docs, Sheets, Slides, PDF y Looma Studio en una sola cuenta con 100 créditos iniciales para generación IA."
      : "Unite Looma Docs, Sheets, Slides, PDF, and Looma Studio under one account with 100 starter credits for cloud AI.";
  }
  return isSpanish
    ? "Accede a tu bolsa de créditos IA, sincronización entre web y escritorio y a todos los modelos de Looma Studio."
    : "Access your cloud AI credit balance, web-to-desktop sync, and every generative model in Looma Studio.";
}

const SUITE_ITEMS = [
  { label: "Looma One", icon: <LoomaInstallerLogo size={18} /> },
  { label: "Docs", icon: <AppEmblem app="docs" size={18} /> },
  { label: "Sheets", icon: <AppEmblem app="sheets" size={18} /> },
  { label: "Slides", icon: <AppEmblem app="slides" size={18} /> },
  { label: "PDF", icon: <LoomaPdfLogo size={18} /> },
];

/** Left editorial column of the auth portal, floating over the 3D scene. */
export function AuthShowcase(props: AuthShowcaseProps) {
  const { isSpanish } = props;
  return (
    <div className="space-y-7 lg:col-span-6">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,244,224,0.22)] bg-[rgba(255,244,224,0.06)] px-3.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ai-star backdrop-blur-md">
          <Sparkles size={11} aria-hidden="true" />
          <span>LOOMA ONE &amp; LOOMA STUDIO</span>
        </div>

        <h1
          style={{ textShadow: HEADLINE_SHADOW }}
          className="mt-5 font-serif text-[2.65rem] leading-[0.98] tracking-tight text-text sm:text-[3.75rem]"
        >
          <Headline {...props} />
        </h1>

        <p
          style={{ textShadow: COPY_SHADOW }}
          className="mt-4 max-w-[46ch] text-[0.98rem] leading-relaxed text-(--muted-strong)"
        >
          {getSubheadline(props)}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {SUITE_ITEMS.map((item) => (
          <span
            key={item.label}
            className="inline-flex items-center gap-2 rounded-[5px] border border-[rgba(237,239,245,0.14)] bg-[#080B14]/65 px-3 py-1.5 font-mono text-[0.66rem] text-text backdrop-blur-xl"
          >
            {item.icon}
            <span>{item.label}</span>
          </span>
        ))}
      </div>

      <div className="inline-flex flex-wrap items-center gap-4 rounded-md border border-[rgba(255,244,224,0.18)] bg-[#080B14]/60 px-4 py-3 font-mono text-[0.66rem] backdrop-blur-xl">
        <span className="inline-flex items-center gap-2 text-ai-star">
          <Coins size={13} aria-hidden="true" />
          <span>{isSpanish ? "100 CRÉDITOS INICIALES · $0" : "100 STARTER CREDITS · $0"}</span>
        </span>
        <span className="text-[rgba(237,239,245,0.2)]" aria-hidden="true">
          |
        </span>
        <Link
          href="/pricing"
          className="inline-flex items-center gap-1 uppercase tracking-[0.08em] text-(--muted-strong) transition-colors hover:text-ai-star"
        >
          <span>{isSpanish ? "Ver planes y modelos" : "View plans & models"}</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
