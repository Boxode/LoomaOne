import type { SiteContent } from "../types";

export const collaboration: SiteContent["collaboration"] = {
  telemetry: "T+00:36 · COLABORACIÓN EN VIVO",
  heading: "Edita en equipo sin pisarse los pasos.",
  subheadline:
    "Cursores con nombre, selección por celda y comentarios en tiempo real entre texto y hoja de cálculo.",
  docTitle: "Minuta_Lanzamiento.ldoc",
  docLines: [
    "1. Confirmar empaque final con proveedor antes del viernes.",
    "2. Validar margen mínimo de 68% en la tabla de costos.",
    "3. Compartir versión final del pitch con socios.",
  ],
  sheetTitle: "Costos_Lanzamiento.lsht",
  sheetRows: [
    ["Empaque kraft", "$6,400", "Listo"],
    ["Tueste lote 01", "$15,100", "En curso"],
    ["Margen neto", "68.4%", "Verificado"],
  ],
  typingLabel: "Sofía M. está editando la línea 2…",
  collaborators: [
    { name: "Sofía M.", role: "Estrategia", initials: "SM", tone: "docs" },
    { name: "Diego R.", role: "Finanzas", initials: "DR", tone: "sheets" },
    { name: "Camila V.", role: "Diseño", initials: "CV", tone: "slides" },
  ],
};
