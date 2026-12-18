import { cn } from "@/shared/lib/utils";
import type { OAuthProvider } from "../../lib/auth.constants";
import { GitHubMark, GoogleMark, MicrosoftMark } from "../OAuthProviderMarks";

interface OAuthButtonsProps {
  isSpanish: boolean;
  disabled: boolean;
  activeProvider: OAuthProvider | null;
  onSelect: (provider: OAuthProvider) => void;
}

const PROVIDERS: Array<{ id: OAuthProvider; name: string; icon: React.ReactNode }> = [
  { id: "google", name: "Google", icon: <GoogleMark size={20} /> },
  { id: "microsoft", name: "Microsoft", icon: <MicrosoftMark size={19} /> },
  { id: "github", name: "GitHub", icon: <GitHubMark size={20} /> },
];

/** "Continue with" divider + three icon-only provider buttons. */
export function OAuthButtons({ isSpanish, disabled, activeProvider, onSelect }: OAuthButtonsProps) {
  return (
    <div className="mt-6">
      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-[rgba(237,239,245,0.12)]" aria-hidden="true" />
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
          {isSpanish ? "Continuar con" : "Continue with"}
        </span>
        <span className="h-px flex-1 bg-[rgba(237,239,245,0.12)]" aria-hidden="true" />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {PROVIDERS.map((provider) => {
          const label = `${isSpanish ? "Continuar con" : "Continue with"} ${provider.name}`;
          return (
            <button
              key={provider.id}
              type="button"
              disabled={disabled}
              title={label}
              aria-label={label}
              onClick={() => onSelect(provider.id)}
              className={cn(
                "flex h-12 cursor-pointer items-center justify-center rounded-md border transition-all disabled:cursor-not-allowed disabled:opacity-60",
                activeProvider === provider.id
                  ? "border-ai-star bg-[rgba(255,244,224,0.12)] shadow-[0_0_24px_-6px_rgba(255,244,224,0.4)]"
                  : "border-[rgba(237,239,245,0.16)] bg-[#0C101B]/80 hover:-translate-y-0.5 hover:border-[rgba(255,244,224,0.38)] hover:bg-[#131929]"
              )}
            >
              {provider.icon}
            </button>
          );
        })}
      </div>
    </div>
  );
}
