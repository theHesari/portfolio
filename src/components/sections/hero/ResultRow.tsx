import type { Result, ResultId } from "@/types/content";
import type { Dictionary } from "@/types/i18n";

type ResultsCopy = Dictionary["hero"]["results"];

interface ResultRowProps {
  result: Result;
  copy: ResultsCopy["items"][ResultId];
  labels: Pick<ResultsCopy, "before" | "after">;
}

interface BarProps {
  label: string;
  value: string;
  /** Length of the bar as a percentage of the track. */
  share: number;
  accent?: boolean;
}

function Bar({ label, value, share, accent = false }: BarProps) {
  return (
    // Fixed label and value columns, so every track has the same length and the bars are to scale.
    <div className="grid grid-cols-[4rem_minmax(0,1fr)_7rem] items-center gap-3 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="contents">
        <span aria-hidden className="h-2 rounded-sm bg-raised">
          {/* inline-size is logical, so the bar grows from the right in RTL. */}
          <span
            className={`block h-full rounded-sm ${accent ? "bg-accent" : "bg-muted/40"}`}
            style={{ inlineSize: `${share}%` }}
          />
        </span>
        <span className="whitespace-nowrap text-end font-mono tabular-nums">
          {value}
        </span>
      </dd>
    </div>
  );
}

export function ResultRow({ result, copy, labels }: ResultRowProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-medium">{copy.label}</h3>
        {copy.change && (
          <p className="font-mono text-sm tabular-nums text-accent">
            <bdi dir="ltr">{copy.change}</bdi>
          </p>
        )}
      </div>
      <dl className="mt-4 space-y-3">
        <Bar label={labels.before} value={copy.before} share={100} />
        <Bar
          label={labels.after}
          value={copy.after}
          share={(result.after / result.before) * 100}
          accent
        />
      </dl>
    </div>
  );
}
