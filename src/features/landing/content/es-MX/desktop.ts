import type { SiteContent } from "../types";
import { LAUNCHER_VERSION } from "@/shared/lib/release-versions";

export const desktop: SiteContent["desktop"] = {
  telemetry: "T+00:48 · MODO ESCRITORIO WINDOWS",
  heading: "Funciona sin conexión. Vive en tu Windows.",
  subheadline:
    "Construida con Rust y Tauri v2 (cero Electron) para abrir archivos locales, fuentes del sistema e IA offline con arranque instantáneo.",
  capsuleStatus: "CÁPSULA ACOPLADA · MODO LOCAL LISTO",
  windowTitle: "Looma One Desktop — Proyecto_Local.looma",
  windowBadge: "SIN CONEXIÓN · AUTO-SYNC",
  features: [
    {
      title: "Abre archivos locales al instante",
      detail: "Trabaja directo sobre carpetas de tu equipo sin subir documentos primero.",
    },
    {
      title: "Cero interrupciones sin internet",
      detail: "Redacta, recalcula fórmulas y edita láminas completamente offline.",
    },
    {
      title: "Sincronización al volver en línea",
      detail: "Cada cambio local se reconcilia en orden cuando recuperas conexión.",
    },
    {
      title: "IA local integrada + MCP y BYOK",
      detail:
        "Ejecuta modelos locales según tu RAM/CPU o conecta servidores MCP y tus propias API keys.",
    },
  ],
  ctaLabel: "Descargar Looma One",
  versionTag: `v${LAUNCHER_VERSION}`,
  requirementsNote: "Windows 10 / 11 (64-bit) · Instaladores .exe y .msi · 8 GB RAM recomendados",
  downloadHub: {
    defaultBadge: "INSTALADOR RECOMENDADO · GESTOR DE APPS",
    defaultNote:
      "Abre una ventana dedicada para descargar, actualizar y administrar todas tus aplicaciones Looma desde un solo lugar.",
    platformLabels: {
      win: "Windows (.exe / .msi)",
      mac: "macOS (.dmg)",
      linux: "Linux (.AppImage / .deb / .rpm)",
    },
    installerBadges: {
      exe: "Estándar (.exe)",
      msi: "Empresarial (.msi)",
      dmg: "Universal (.dmg)",
      appimage: "Portátil (.AppImage)",
      deb: "Debian / Ubuntu (.deb)",
      rpm: "Fedora / RHEL (.rpm)",
    },
    individualToggleShow: "¿Prefieres descargar cada app por separado?",
    individualToggleHide: "Ocultar descargas individuales",
    individualSubtitle:
      "Instaladores independientes por aplicación, listos para descargar sin instalar el gestor completo.",
    directDownloadLabel: "Descargar",
    openInHubLabel: "Abrir en Looma One",
    comingSoonLabel: "Próximamente",
    shaLabel: "SHA-256",
    copyShaLabel: "Copiar",
    copiedShaLabel: "Copiado",
    cdnEndpointLabel: "CDN",
  },
};
