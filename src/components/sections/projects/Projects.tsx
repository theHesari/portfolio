import { Section } from "@/components/ui/Section";
import { projects as projectList } from "@/data/projects";
import type { Dictionary } from "@/types/i18n";
import { ProjectCard } from "./ProjectCard";

export function Projects({ projects }: { projects: Dictionary["projects"] }) {
  return (
    <Section id="projects" eyebrow={projects.eyebrow} title={projects.title}>
      <div className="grid gap-5 md:grid-cols-2">
        {projectList.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            copy={projects.items[project.id]}
            labels={projects.labels}
          />
        ))}
      </div>
    </Section>
  );
}
