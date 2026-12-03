import { TagList } from "@/components/ui/TagList";
import type { ExperienceId } from "@/types/content";
import type { Dictionary } from "@/types/i18n";

interface ExperienceItemProps {
  copy: Dictionary["experience"]["items"][ExperienceId];
  tools: string[];
}

export function ExperienceItem({ copy, tools }: ExperienceItemProps) {
  return (
    <article className="grid gap-6 border-t border-border py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
      <header>
        {copy.period && (
          <p className="font-mono text-sm text-muted">{copy.period}</p>
        )}
        <h3 className="mt-2 text-lg font-medium">{copy.company}</h3>
        {copy.summary && (
          <p className="mt-1 text-sm leading-6 text-muted">{copy.summary}</p>
        )}
      </header>
      <div>
        <h4 className="text-xl font-medium">{copy.role}</h4>
        <ul className="mt-4 list-disc space-y-2 ps-5 leading-7 text-secondary marker:text-muted">
          {copy.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <TagList items={tools} className="mt-6" />
      </div>
    </article>
  );
}
