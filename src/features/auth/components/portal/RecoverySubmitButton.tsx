import { ArrowRight } from "lucide-react";

export function RecoverySubmitButton({
  submitting,
  idleLabel,
  busyLabel,
}: {
  submitting: boolean;
  idleLabel: string;
  busyLabel: string;
}) {
  return (
    <button
      type="submit"
      disabled={submitting}
      className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.22)] transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span>{submitting ? busyLabel : idleLabel}</span>
      <ArrowRight size={14} aria-hidden="true" />
    </button>
  );
}
