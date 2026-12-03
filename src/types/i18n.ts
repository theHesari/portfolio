import type en from "@/i18n/dictionaries/en";

/** English is the source of truth; every other locale must match its shape. */
export type Dictionary = typeof en;
