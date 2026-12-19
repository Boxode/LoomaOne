import { FIELD_INPUT, FIELD_LABEL } from "./AccountCard";

interface FreshCodeFieldProps {
  id: string;
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

/** Six-digit authenticator code input shown before any sensitive change when 2FA is on. */
export function FreshCodeField({
  id,
  label,
  hint,
  value,
  onChange,
  disabled,
}: FreshCodeFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={FIELD_LABEL}>
        {label}
      </label>
      <input
        id={id}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={7}
        placeholder="123 456"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className={`${FIELD_INPUT} max-w-48 text-center font-mono tracking-[0.3em]`}
      />
      <p className="mt-1.5 text-xs text-(--muted)">{hint}</p>
    </div>
  );
}
