import { results } from "@/data/results";
import { enterStep } from "@/lib/motion";
import type { Dictionary } from "@/types/i18n";
import { ResultRow } from "./ResultRow";

/** The hero's visual moment: two real results, drawn to scale. */
export function HeroResults({ results: copy }: { results: Dictionary["hero"]["results"] }) {
  return (
    <aside
      className="enter rounded-2xl border border-border bg-surface p-6 sm:p-8"
      style={enterStep(2)}
    >
      <h2 className="font-mono text-sm text-muted">{copy.title}</h2>
      <div className="mt-8 space-y-10">
        {results.map((result) => (
          <ResultRow
            key={result.id}
            result={result}
            copy={copy.items[result.id]}
            labels={copy}
          />
        ))}
      </div>
    </aside>
  );
}
