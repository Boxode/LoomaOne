"use client";

import type { AppFeatureCard, AppPageSlug } from "@/features/suite-apps/content/apps";

export function CapabilitySpecimen({
  slug,
  index,
  accentHex,
  item,
}: {
  slug: AppPageSlug;
  index: number;
  accentHex: string;
  item: AppFeatureCard;
}) {
  if (slug === "docs" && index === 0) {
    return (
      <div className="space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between text-[0.65rem] text-[#575248]">
          <span>DIFF ENGINE · LÍNEA 14</span>
          <span style={{ color: accentHex }}>CONTROL HUMANO</span>
        </div>
        <div className="border-l-2 border-[#BE123C] bg-[#BE123C]/10 px-3 py-2 text-[#575248] line-through">
          - Esperamos vender bien este mes.
        </div>
        <div
          className="border-l-2 bg-white px-3 py-2 text-[#0B0D12]"
          style={{ borderColor: accentHex }}
        >
          + Meta Mes 1: $148,200 MXN (+24%).
        </div>
      </div>
    );
  }

  if (slug === "sheets" && index === 0) {
    return (
      <div className="space-y-3 font-mono text-xs">
        <div className="border border-[#0B0D12]/25 bg-white px-3 py-2 text-[#0B0D12]">
          &quot;Calcula margen neto del Q1 por línea&quot;
        </div>
        <div className="flex items-center gap-2 text-[0.7rem]">
          <span style={{ color: accentHex }}>AST →</span>
          <span className="border border-[#0B0D12]/20 bg-[#FAF8F4] px-2 py-1 text-[#0B0D12]">
            =PROMEDIO.SI(C2:C5,&quot;&gt;0&quot;,D2:D5)
          </span>
        </div>
      </div>
    );
  }

  if (slug === "slides" && index === 0) {
    return (
      <div className="space-y-3 font-mono text-xs">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="border border-[#0B0D12]/25 bg-white p-2.5 text-center">
            <span className="block text-[0.6rem] text-[#575248]">SHEETS · B5</span>
            <strong className="text-sm text-[#0B0D12]">$148,200</strong>
          </div>
          <span style={{ color: accentHex }}>══▶</span>
          <div className="border border-[#0B0D12] bg-[#0B0D12] p-2.5 text-center text-[#F2EFE9]">
            <span className="block text-[0.6rem] text-[#A1A1AA]">SLIDE 02</span>
            <strong className="text-sm">$148,200</strong>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "pdf" && index === 0) {
    return (
      <div className="space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between text-[0.65rem] text-[#575248]">
          <span>MOTOR PDF // ISO 32000</span>
          <span style={{ color: accentHex }}>EDICIÓN + FIRMA</span>
        </div>
        <div
          className="border-l-2 bg-white px-3 py-2 text-[#0B0D12]"
          style={{ borderColor: accentHex }}
        >
          Cláusula 4.ª actualizada · Tipografía preservada
        </div>
        <div className="flex items-center justify-between border border-[#0B0D12]/20 bg-[#FAF8F4] px-3 py-1.5 text-[0.66rem]">
          <span className="text-[#575248]">SHA256: 9F4E·21C8</span>
          <span className="font-semibold text-[#047857]">SELLO OK</span>
        </div>
      </div>
    );
  }

  if (slug === "desktop") {
    return (
      <div className="space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between text-[0.65rem] text-[#575248]">
          <span>DISCO LOCAL // WIN64</span>
          <span style={{ color: accentHex }}>CRDT DETERMINISTA</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            ["01", "Edición local"],
            ["02", "Hash SHA256"],
            ["03", "Sync seguro"],
          ].map(([step, label]) => (
            <div key={step} className="border border-[#0B0D12]/25 bg-white p-2.5">
              <span className="block text-[0.6rem]" style={{ color: accentHex }}>
                {step}
              </span>
              <span className="mt-1 block text-[0.68rem] text-[#0B0D12]">{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 font-mono text-xs">
      <div className="flex items-center justify-between text-[0.65rem] text-[#575248]">
        <span>ESPECIFICACIÓN VERIFICADA</span>
        <span style={{ color: accentHex }}>0{index + 1} / 06</span>
      </div>
      <div className="border border-[#0B0D12]/20 bg-white p-4">
        <p className="text-[0.68rem] uppercase tracking-widest" style={{ color: accentHex }}>
          {item.eyebrow}
        </p>
        <p className="mt-1.5 font-sans text-sm font-semibold text-[#0B0D12]">{item.title}</p>
        <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#45413A]">
          {item.description}
        </p>
      </div>
    </div>
  );
}
