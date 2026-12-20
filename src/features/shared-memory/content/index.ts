import type { Locale } from "@/features/landing/content/types";
import { SHARED_MEMORY_EN } from "./copy.en";
import { SHARED_MEMORY_ES } from "./copy.es-MX";
import type { SharedMemoryCopy } from "./copy.types";

export function getSharedMemoryCopy(locale: Locale): SharedMemoryCopy {
  return locale === "es-MX" ? SHARED_MEMORY_ES : SHARED_MEMORY_EN;
}

export type { SharedMemoryCopy } from "./copy.types";
