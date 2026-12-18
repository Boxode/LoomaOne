import { PRESS_KIT_EN } from "./copy.en";
import { PRESS_KIT_ES } from "./copy.es-MX";
import type { PressKitCopy } from "./copy.types";

export function getPressKitCopy(locale: "en" | "es-MX"): PressKitCopy {
  return locale === "es-MX" ? PRESS_KIT_ES : PRESS_KIT_EN;
}

export type { PressKitCopy } from "./copy.types";
export { BOILERPLATE, type BoilerplateLength } from "./boilerplate";
export { LOGOS, PRESS_KIT_BASE, PRESS_KIT_ZIP, logoPaths, type LogoAsset } from "./logos";
export { APP_GRADIENTS, PALETTE, type PaletteColor } from "./palette";
