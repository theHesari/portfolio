import type { Result } from "@/types/content";

/**
 * Figures from the CV, at DGShahr. Bar lengths are drawn to scale:
 * - npl: the NPL rate fell 34%, so it is indexed (before = 100, after = 66).
 * - response: risk-detection response time went from 5s to 900ms (in ms).
 * The text shown next to each bar lives in `hero.results` in the dictionaries.
 */
export const results: Result[] = [
  { id: "npl", before: 100, after: 66 },
  { id: "response", before: 5000, after: 900 },
];
