import type { Locale } from "@/i18n/config";

/** Swap the leading locale segment of a pathname: `/en/x` -> `/fa/x`. */
export function switchLocalePath(
  pathname: string,
  from: Locale,
  to: Locale,
): string {
  const hasFrom = pathname === `/${from}` || pathname.startsWith(`/${from}/`);
  const rest = hasFrom ? pathname.slice(from.length + 1) : pathname;
  return `/${to}${rest}`;
}
