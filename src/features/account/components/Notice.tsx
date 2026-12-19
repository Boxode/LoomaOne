import { cn } from "@/shared/lib/utils";

interface NoticeProps {
  kind: "error" | "success" | "info";
  children: React.ReactNode;
  action?: React.ReactNode;
}

const STYLES = {
  error: "border-[rgba(244,63,94,0.4)] bg-[rgba(244,63,94,0.1)] text-[#FDA4AF]",
  success: "border-[rgba(16,185,129,0.4)] bg-[rgba(16,185,129,0.1)] text-[#6EE7B7]",
  info: "border-[rgba(237,239,245,0.2)] bg-[rgba(237,239,245,0.05)] text-(--muted-strong)",
} as const;

export function Notice({ kind, children, action }: NoticeProps) {
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={cn("rounded-md border px-3.5 py-2.5 text-xs leading-relaxed", STYLES[kind])}
    >
      <p>{children}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
