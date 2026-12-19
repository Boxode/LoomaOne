"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { TotpFactor } from "@/features/auth/lib/mfa";
import {
  BUTTON_DANGER,
  BUTTON_GHOST,
  BUTTON_PRIMARY,
  FIELD_INPUT,
  FIELD_LABEL,
} from "./AccountCard";
import { FreshCodeField } from "./FreshCodeField";
import { Notice } from "./Notice";
import { useFreshAuth } from "../hooks/useFreshAuth";

interface SensitiveDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  body: string;
  confirmLabel: string;
  tone?: "danger" | "neutral";
  factors: TotpFactor[];
  /** When set, the confirm button stays disabled until the user types a matching phrase. */
  phrase?: { hint: string; matches: (input: string) => boolean };
  /** Runs after the code (if any) is accepted. Return an error message, or `null` on success. */
  onConfirm: () => Promise<{ error: string; reauth?: boolean } | null>;
}

/**
 * Modal for destructive or sensitive actions. Built on the native `<dialog>` element so focus is
 * trapped and Escape closes it. Optionally requires a typed phrase and a fresh authenticator code.
 */
export function SensitiveDialog({
  open,
  onClose,
  title,
  body,
  confirmLabel,
  tone = "neutral",
  factors,
  phrase,
  onConfirm,
}: SensitiveDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const uid = useId();
  const fresh = useFreshAuth(factors);
  const { copy } = fresh;
  const [typed, setTyped] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<{ error: string; reauth?: boolean } | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function reset() {
    setTyped("");
    setCode("");
    setFailure(null);
    setBusy(false);
  }

  function handleClose() {
    reset();
    onClose();
  }

  const phraseOk = phrase ? phrase.matches(typed) : true;
  const codeOk = !fresh.needsCode || code.replace(/\D/g, "").length === 6;
  const canSubmit = phraseOk && codeOk && !busy;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    setFailure(null);
    setBusy(true);
    const codeError = await fresh.confirmCode(code);
    if (codeError) {
      setBusy(false);
      setCode("");
      setFailure({ error: codeError });
      return;
    }
    const result = await onConfirm();
    setBusy(false);
    if (result) {
      setCode("");
      setFailure(result);
    }
  }

  return (
    <dialog
      ref={ref}
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) handleClose();
      }}
      onClick={(event) => {
        if (event.target === ref.current && !busy) handleClose();
      }}
      aria-labelledby={`${uid}-title`}
      className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-[8px] border border-[rgba(237,239,245,0.2)] bg-[#0A0C12] p-0 text-(--text) shadow-[0_40px_120px_-20px_rgba(0,0,0,0.95)] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-7" noValidate>
        <div>
          <h2 id={`${uid}-title`} className="font-serif text-[1.7rem] leading-tight">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-(--muted-strong)">{body}</p>
        </div>

        {phrase && (
          <div>
            <label htmlFor={`${uid}-phrase`} className={FIELD_LABEL}>
              {phrase.hint}
            </label>
            <input
              id={`${uid}-phrase`}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              value={typed}
              disabled={busy}
              onChange={(event) => setTyped(event.target.value)}
              className={FIELD_INPUT}
            />
          </div>
        )}

        {fresh.needsCode && (
          <FreshCodeField
            id={`${uid}-code`}
            label={copy.common.codeLabel}
            hint={copy.common.codeHint}
            value={code}
            disabled={busy}
            onChange={setCode}
          />
        )}

        {failure && (
          <Notice
            kind="error"
            action={
              failure.reauth && (
                <button
                  type="button"
                  onClick={() => void fresh.signInAgain()}
                  className="cursor-pointer font-mono text-[0.64rem] uppercase tracking-[0.1em] underline"
                >
                  {copy.common.reauthButton}
                </button>
              )
            }
          >
            {failure.error}
          </Notice>
        )}

        <div className="flex flex-wrap justify-end gap-2.5">
          <button type="button" onClick={handleClose} disabled={busy} className={BUTTON_GHOST}>
            {copy.common.cancel}
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className={tone === "danger" ? BUTTON_DANGER : BUTTON_PRIMARY}
          >
            {busy ? copy.common.working : confirmLabel}
          </button>
        </div>
      </form>
    </dialog>
  );
}
