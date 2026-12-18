export function AuthFeedback({ error, status }: { error: string | null; status: string | null }) {
  return (
    <>
      {error && (
        <div
          role="alert"
          className="rounded-md border border-[rgba(244,63,94,0.4)] bg-[rgba(244,63,94,0.12)] px-3.5 py-2.5 text-xs text-[#FDA4AF]"
        >
          {error}
        </div>
      )}
      {status && (
        <div
          role="status"
          className="rounded-md border border-[rgba(16,185,129,0.4)] bg-[rgba(16,185,129,0.12)] px-3.5 py-2.5 text-xs text-[#6EE7B7]"
        >
          {status}
        </div>
      )}
    </>
  );
}
