import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt = "Looma One — Your entire workspace, woven in real time.";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 68px",
        backgroundColor: "#05060A",
        backgroundImage:
          "radial-gradient(circle at 50% 20%, rgba(255,244,224,0.16), transparent 52%), radial-gradient(circle at 16% 74%, rgba(34,211,238,0.18), transparent 48%), radial-gradient(circle at 84% 74%, rgba(249,115,22,0.16), transparent 48%)",
        color: "#EDEFF5",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              border: "1px solid rgba(255,244,224,0.35)",
              background: "rgba(255,244,224,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 2C16.8 11.1 20.9 15.2 30 16C20.9 16.8 16.8 20.9 16 30C15.2 20.9 11.1 16.8 2 16C11.1 15.2 15.2 11.1 16 2Z"
                fill="#FFF4E0"
              />
            </svg>
          </div>
          <span style={{ fontSize: "24px", letterSpacing: "0.18em", color: "#FFF4E0" }}>
            LOOMA ONE
          </span>
        </div>
        <span
          style={{
            fontSize: "16px",
            letterSpacing: "0.14em",
            color: "#9AA2B5",
            textTransform: "uppercase",
          }}
        >
          BY BOXODE · GETLOOMA.ONE
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
        <div style={{ fontSize: "68px", lineHeight: 1.04, color: "#EDEFF5" }}>
          Your entire workspace, woven in real time.
        </div>
        <div style={{ fontSize: "26px", color: "#9AA2B5", lineHeight: 1.35 }}>
          Docs, Sheets, Slides, and PDF orchestrated from a single live memory — native speed and
          local-first privacy.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "24px", fontSize: "19px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "9px", color: "#22D3EE" }}>
          <div
            style={{ width: "10px", height: "10px", borderRadius: "9999px", background: "#22D3EE" }}
          />
          <span>Docs</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "9px", color: "#10B981" }}>
          <div
            style={{ width: "10px", height: "10px", borderRadius: "9999px", background: "#10B981" }}
          />
          <span>Sheets</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "9px", color: "#F97316" }}>
          <div
            style={{ width: "10px", height: "10px", borderRadius: "9999px", background: "#F97316" }}
          />
          <span>Slides</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "9px", color: "#FB7185" }}>
          <div
            style={{ width: "10px", height: "10px", borderRadius: "9999px", background: "#FB7185" }}
          />
          <span>PDF</span>
        </div>
        <span style={{ marginLeft: "auto", color: "#FFF4E0", fontSize: "18px" }}>
          Web · Windows (.exe / .msi) · macOS
        </span>
      </div>
    </div>,
    { ...size }
  );
}
