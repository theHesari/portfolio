"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { switchLocalePath } from "@/lib/locale-path";

interface LanguageSwitcherProps {
  current: Locale;
  target: Locale;
  /** The target language written in itself, e.g. "فارسی". It is the link's accessible name. */
  targetName: string;
}

export function LanguageSwitcher({
  current,
  target,
  targetName,
}: LanguageSwitcherProps) {
  const pathname = usePathname();

  return (
    <Link
      href={switchLocalePath(pathname, current, target)}
      hrefLang={target}
      lang={target}
      className="flex h-9 items-center rounded-lg border border-border bg-surface px-3 text-sm transition-colors hover:bg-raised"
    >
      {targetName}
    </Link>
  );
}
