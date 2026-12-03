import type { CSSProperties } from "react";

/** Position in the load-in stagger (see `.enter` in globals.css). */
export const enterStep = (index: number): CSSProperties =>
  ({ "--i": index }) as CSSProperties;
