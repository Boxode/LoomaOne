import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { MIN_PASSWORD_LENGTH, STRENGTH_COLORS } from "../../lib/auth.constants";
import type { PasswordStrengthLevel } from "../../lib/auth.helpers";

const LABEL_CLASS =
  "block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-(--muted-strong)";
const INPUT_CLASS =
  "h-11 w-full rounded-md border border-[rgba(237,239,245,0.16)] bg-[#05070E]/85 text-sm text-(--text) placeholder:text-(--muted) focus:border-(--ai-star) focus:outline-none";

interface TextFieldProps {
  id: string;
  name: string;
  type: "text" | "email" | "password";
  label: string;
  autoComplete: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export function AuthTextField({ id, label, onChange, ...input }: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
      </label>
      <input
        id={id}
        required
        {...input}
        onChange={(event) => onChange(event.target.value)}
        className={cn("mt-1.5 px-3.5", INPUT_CLASS)}
      />
    </div>
  );
}

interface PasswordFieldProps {
  /** New-password semantics: strength meter, `new-password` autocomplete, no "forgot" link. */
  isSignup: boolean;
  id?: string;
  label?: string;
  isSpanish: boolean;
  value: string;
  visible: boolean;
  strength: PasswordStrengthLevel;
  strengthLabels: readonly string[];
  onChange: (value: string) => void;
  onToggleVisible: () => void;
}

export function AuthPasswordField({
  isSignup,
  id = "auth-password",
  label,
  isSpanish,
  value,
  visible,
  strength,
  strengthLabels,
  onChange,
  onToggleVisible,
}: PasswordFieldProps) {
  const toggleLabel = visible
    ? isSpanish
      ? "Ocultar contraseña"
      : "Hide password"
    : isSpanish
      ? "Mostrar contraseña"
      : "Show password";

  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className={LABEL_CLASS}>
          {label ?? (isSpanish ? "Contraseña" : "Password")}
        </label>
        {!isSignup && (
          <Link
            href="/forgot-password"
            className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-(--muted) hover:text-(--ai-star)"
          >
            {isSpanish ? "¿Olvidaste tu contraseña?" : "Forgot password?"}
          </Link>
        )}
      </div>
      <div className="relative mt-1.5">
        <input
          id={id}
          name="password"
          type={visible ? "text" : "password"}
          autoComplete={isSignup ? "new-password" : "current-password"}
          required
          minLength={MIN_PASSWORD_LENGTH}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="••••••••••••"
          className={cn("pr-11 pl-3.5", INPUT_CLASS)}
        />
        <button
          type="button"
          onClick={onToggleVisible}
          aria-label={toggleLabel}
          className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-muted hover:text-text"
        >
          {visible ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>

      {isSignup && (
        <PasswordStrengthMeter
          isSpanish={isSpanish}
          strength={strength}
          label={strengthLabels[strength]}
        />
      )}
    </div>
  );
}

function PasswordStrengthMeter({
  isSpanish,
  strength,
  label,
}: {
  isSpanish: boolean;
  strength: PasswordStrengthLevel;
  label: string;
}) {
  return (
    <div className="mt-2.5 space-y-1.5">
      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((level) => (
          <span
            key={level}
            className={cn(
              "h-1 rounded-full transition-colors",
              strength >= level ? STRENGTH_COLORS[strength] : "bg-[rgba(237,239,245,0.12)]"
            )}
          />
        ))}
      </div>
      <p className="font-mono text-[0.6rem] text-muted">
        {isSpanish ? "Seguridad: " : "Strength: "}
        <span className="text-(--muted-strong)">{label}</span>
        {" · "}
        {isSpanish
          ? `Mínimo ${MIN_PASSWORD_LENGTH} caracteres`
          : `Minimum ${MIN_PASSWORD_LENGTH} characters`}
      </p>
    </div>
  );
}

interface TermsCheckboxProps {
  isSpanish: boolean;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function AuthTermsCheckbox({ isSpanish, checked, onChange }: TermsCheckboxProps) {
  const linkClass = "text-ai-star underline";
  return (
    <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-relaxed text-(--muted-strong)">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 h-4 w-4 rounded-xs border-[rgba(237,239,245,0.3)] bg-[#05060A] accent-[#FFF4E0]"
      />
      <span>
        {isSpanish ? (
          <>
            Acepto los{" "}
            <Link href="/terms" className={linkClass}>
              Términos de Servicio
            </Link>{" "}
            y el{" "}
            <Link href="/privacy" className={linkClass}>
              Aviso de Privacidad
            </Link>
            .
          </>
        ) : (
          <>
            I agree to the{" "}
            <Link href="/terms" className={linkClass}>
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className={linkClass}>
              Privacy Notice
            </Link>
            .
          </>
        )}
      </span>
    </label>
  );
}
