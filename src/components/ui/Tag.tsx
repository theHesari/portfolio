import type { ReactNode } from "react";

/** `dir="auto"` lets Latin tool names and Persian words each keep their own direction. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span
      dir="auto"
      className="rounded-md border border-border bg-surface px-3 py-1 text-sm text-secondary"
    >
      {children}
    </span>
  );
}
