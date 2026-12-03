import { Section } from "@/components/ui/Section";
import { experience } from "@/data/experience";
import type { Dictionary } from "@/types/i18n";
import { ExperienceItem } from "./ExperienceItem";

export function Experience({
  experience: copy,
}: {
  experience: Dictionary["experience"];
}) {
  return (
    <Section id="experience" eyebrow={copy.eyebrow} title={copy.title}>
      <div className="border-b border-border">
        {experience.map((job) => (
          <ExperienceItem
            key={job.id}
            copy={copy.items[job.id]}
            tools={job.tools}
          />
        ))}
      </div>
    </Section>
  );
}
