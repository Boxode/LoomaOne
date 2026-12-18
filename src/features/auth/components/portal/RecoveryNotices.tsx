import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";

interface RecoveryNoticesProps {
  isReset: boolean;
  isSpanish: boolean;
  error: string | null;
  success: string | null;
}

export function RecoveryNotices({ isReset, isSpanish, error, success }: RecoveryNoticesProps) {
  return (
    <>
      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-md border border-[#FB7185]/40 bg-[#FB7185]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#FECDD3]"
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0 text-[#FB7185]" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="mt-5 space-y-3 rounded-md border border-[#10B981]/40 bg-[#10B981]/10 px-3.5 py-3 text-xs leading-relaxed text-[#A7F3D0]"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#10B981]" aria-hidden="true" />
            <span>{success}</span>
          </div>
          {isReset && (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-widest text-(--ai-star) hover:underline"
            >
              <span>{isSpanish ? "Ir a iniciar sesión" : "Go to sign in"}</span>
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </>
  );
}
