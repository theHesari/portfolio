import { TagList } from "@/components/ui/TagList";
import type { Project, ProjectId } from "@/types/content";
import type { Dictionary } from "@/types/i18n";
import { ProjectLinks } from "./ProjectLinks";

interface ProjectCardProps {
  project: Project;
  copy: Dictionary["projects"]["items"][ProjectId];
  labels: Dictionary["projects"]["labels"];
}

export function ProjectCard({ project, copy, labels }: ProjectCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-foreground/30">
      <p className="font-mono text-sm text-muted">{labels.kind[project.kind]}</p>
      {copy.highlight ? (
        <>
          <p className="mt-4 text-2xl font-medium leading-snug tabular-nums">
            {copy.highlight}
          </p>
          <h3 className="mt-2 text-base font-medium">{copy.title}</h3>
        </>
      ) : (
        // No figure to lead with: the title takes the large first line, so every card opens the same way.
        <h3 className="mt-4 text-2xl font-medium leading-snug">{copy.title}</h3>
      )}
      <p className="mt-3 flex-1 leading-7 text-secondary">{copy.summary}</p>
      <TagList items={project.tech} className="mt-6" />
      <ProjectLinks project={project} labels={labels} />
    </article>
  );
}
