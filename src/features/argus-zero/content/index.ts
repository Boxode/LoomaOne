import type { Locale } from "@/features/landing/content/types";
import { ARGUS_ZERO_EN } from "./copy.en";
import { ARGUS_ZERO_ES } from "./copy.es-MX";
import type { ArgusZeroCopy } from "./copy.types";

export function getArgusZeroCopy(locale: Locale): ArgusZeroCopy {
  return locale === "es-MX" ? ARGUS_ZERO_ES : ARGUS_ZERO_EN;
}

export type { ArgusZeroCopy } from "./copy.types";
