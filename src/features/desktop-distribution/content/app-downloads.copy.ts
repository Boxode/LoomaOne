import type { DesktopOs } from "../lib/platform-detect";

export interface AppDownloadsCopy {
  topLeft: (appName: string) => string;
  topRight: string;
  optionOneTag: string;
  optionOneTitle: string;
  optionOneBody: string;
  optionOneCta: (os: string) => string;
  optionOneAll: string;
  optionTwoTag: string;
  headingStandalone: (appName: string) => string;
  headingAccent: string;
  leadStandalone: (appName: string) => string;
  headingLauncher: string;
  headingLauncherAccent: string;
  leadLauncher: string;
  platform: string;
  yourSystem: string;
  standaloneFor: (os: string) => string;
  downloadFor: (os: string) => string;
  otherFiles: (appName: string, os: string) => string;
  noOtherFiles: string;
  osLabels: Record<DesktopOs, string>;
  formats: Record<string, { title: string; note: string }>;
  unavailable: string;
  comingSoon: string;
  linuxHint: string;
  osMeta: Record<DesktopOs, string>;
  standaloneSoon: (appName: string) => string;
  mobileNote: string;
  checksumNote: string;
  /** Attribution required by FreeDictionaryAPI.com; shown on the Docs and Sheets pages. */
  synonymsCredit: { lead: string; data: string; end: string; notInPortable: string };
}

const formatsEn: AppDownloadsCopy["formats"] = {
  ".exe": { title: "Installer (64-bit)", note: "Most Windows 10 and 11 PCs." },
  ".msi": { title: "Enterprise installer (MSI)", note: "For IT deployment and group policy." },
  ".dmg": { title: "Disk image (Universal)", note: "Apple Silicon and Intel Macs." },
  "Portable x64": {
    title: "Portable (x64)",
    note: "No install. Unzip and run, even from a USB drive. App only, no AI models.",
  },
  "Portable ARM64": {
    title: "Portable (ARM64)",
    note: "For Windows on ARM (Snapdragon, Surface). No install, no AI models.",
  },
  ".AppImage": { title: "AppImage (x86_64)", note: "Most distros. Mark it executable and run." },
  ".deb": { title: "Debian package (x86_64)", note: "Debian, Ubuntu and derivatives." },
  ".rpm": { title: "RPM package (x86_64)", note: "Fedora and other RPM-based distros." },
};

const formatsEs: AppDownloadsCopy["formats"] = {
  ".exe": { title: "Instalador (64 bits)", note: "La mayoría de las PC con Windows 10 y 11." },
  ".msi": {
    title: "Instalador empresarial (MSI)",
    note: "Para despliegue de TI y directivas de grupo.",
  },
  ".dmg": { title: "Imagen de disco (Universal)", note: "Macs con Apple Silicon e Intel." },
  "Portable x64": {
    title: "Portátil (x64)",
    note: "Sin instalar. Descomprime y ejecuta, incluso desde una USB. Solo la app, sin modelos de IA.",
  },
  "Portable ARM64": {
    title: "Portátil (ARM64)",
    note: "Para Windows en ARM (Snapdragon, Surface). Sin instalar y sin modelos de IA.",
  },
  ".AppImage": {
    title: "AppImage (x86_64)",
    note: "La mayoría de las distros. Márcalo como ejecutable y ábrelo.",
  },
  ".deb": { title: "Paquete Debian (x86_64)", note: "Debian, Ubuntu y derivadas." },
  ".rpm": { title: "Paquete RPM (x86_64)", note: "Fedora y otras distros basadas en RPM." },
};

export const APP_DOWNLOADS_EN: AppDownloadsCopy = {
  topLeft: (app) => `GET ${app.toUpperCase()}`,
  topRight: "FREE · OPEN SOURCE",
  optionOneTag: "OPTION 1 · RECOMMENDED",
  optionOneTitle: "Get the Looma One desktop app",
  optionOneBody:
    "One installer that downloads, updates and manages every Looma app, including this one, from a single window.",
  optionOneCta: (os) => `Looma One for ${os}`,
  optionOneAll: "All platforms",
  optionTwoTag: "OPTION 2 · STANDALONE",
  headingStandalone: (app) => `Just ${app}? Download it standalone.`,
  headingAccent: "standalone.",
  leadStandalone: (app) =>
    `These installers add ${app} on its own, without the desktop app. Come back here for new versions, or install Looma One later and it will find ${app} and keep it updated.`,
  headingLauncher: "Download Looma One for your system.",
  headingLauncherAccent: "your system.",
  leadLauncher:
    "Pick the installer that matches your computer. The desktop app installs and updates every Looma app and works fully offline.",
  platform: "PLATFORM",
  yourSystem: "YOUR SYSTEM",
  standaloneFor: (os) => `Standalone for ${os}`,
  downloadFor: (os) => `Download for ${os}`,
  otherFiles: (app, os) => `Other ${app} files for ${os}`,
  noOtherFiles: "This is the only file for this system.",
  osLabels: { windows: "Windows", macos: "macOS", linux: "Linux" },
  formats: formatsEn,
  unavailable: "Installers for this app are coming soon.",
  comingSoon: "Coming soon",
  linuxHint:
    "Not sure which? Ubuntu, Debian and Mint: .deb · Fedora and openSUSE: .rpm · Arch and the rest: AppImage.",
  osMeta: {
    windows: "Windows 10 / 11 · 64-bit",
    macos: "macOS 13.3+ · Apple Silicon & Intel",
    linux: "x86_64 · glibc 2.35+",
  },
  standaloneSoon: (app) =>
    `Standalone installers for ${app} are coming soon. The Looma One desktop app above is available now.`,
  mobileNote: "You're on a phone or tablet. Open this page on your computer to install.",
  checksumNote: "Each file is published with a SHA-256 checksum.",
  synonymsCredit: {
    lead: "English synonyms are provided by ",
    data: ", with data from Wiktionary under the ",
    end: " license.",
    notInPortable: " The portable edition does not include this feature.",
  },
};

export const APP_DOWNLOADS_ES: AppDownloadsCopy = {
  topLeft: (app) => `OBTÉN ${app.toUpperCase()}`,
  topRight: "GRATIS · CÓDIGO ABIERTO",
  optionOneTag: "OPCIÓN 1 · RECOMENDADA",
  optionOneTitle: "Obtén la app de escritorio de Looma One",
  optionOneBody:
    "Un solo instalador que descarga, actualiza y administra todas las apps de Looma, incluida esta, desde una sola ventana.",
  optionOneCta: (os) => `Looma One para ${os}`,
  optionOneAll: "Todas las plataformas",
  optionTwoTag: "OPCIÓN 2 · INDEPENDIENTE",
  headingStandalone: (app) => `¿Solo ${app}? Descárgalo por separado.`,
  headingAccent: "por separado.",
  leadStandalone: (app) =>
    `Estos instaladores agregan ${app} por sí solo, sin la app de escritorio. Vuelve aquí por nuevas versiones, o instala Looma One más tarde y encontrará ${app} y lo mantendrá actualizado.`,
  headingLauncher: "Descarga Looma One para tu sistema.",
  headingLauncherAccent: "tu sistema.",
  leadLauncher:
    "Elige el instalador que corresponde a tu computadora. La app de escritorio instala y actualiza todas las apps de Looma y funciona sin conexión.",
  platform: "PLATAFORMA",
  yourSystem: "TU SISTEMA",
  standaloneFor: (os) => `Independiente para ${os}`,
  downloadFor: (os) => `Descargar para ${os}`,
  otherFiles: (app, os) => `Otros archivos de ${app} para ${os}`,
  noOtherFiles: "Este es el único archivo para este sistema.",
  osLabels: { windows: "Windows", macos: "macOS", linux: "Linux" },
  formats: formatsEs,
  unavailable: "Los instaladores de esta app estarán disponibles pronto.",
  comingSoon: "Próximamente",
  linuxHint:
    "¿No sabes cuál? Ubuntu, Debian y Mint: .deb · Fedora y openSUSE: .rpm · Arch y el resto: AppImage.",
  osMeta: {
    windows: "Windows 10 / 11 · 64 bits",
    macos: "macOS 13.3+ · Apple Silicon e Intel",
    linux: "x86_64 · glibc 2.35+",
  },
  standaloneSoon: (app) =>
    `Los instaladores independientes de ${app} llegarán pronto. La app de escritorio de Looma One, arriba, ya está disponible.`,
  mobileNote: "Estás en un teléfono o tableta. Abre esta página en tu computadora para instalar.",
  checksumNote: "Cada archivo se publica con una suma SHA-256.",
  synonymsCredit: {
    lead: "Los sinónimos en inglés los ofrece ",
    data: ", con datos de Wiktionary bajo la licencia ",
    end: ".",
    notInPortable: " La edición portátil no incluye esta función.",
  },
};
