import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import type { Dictionary } from "@/types/i18n";
import { hasLocale, type Locale } from "./config";

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  fa: () => import("./dictionaries/fa").then((m) => m.default),
};

export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<Dictionary> {
  return loaders[await getLocale()]();
}
