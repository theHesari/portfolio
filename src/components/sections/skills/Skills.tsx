import { Section } from "@/components/ui/Section";
import { skillGroups } from "@/data/skills";
import type { Dictionary } from "@/types/i18n";
import { SkillGroupRow } from "./SkillGroupRow";

export function Skills({ skills }: { skills: Dictionary["skills"] }) {
  return (
    <Section id="skills" eyebrow={skills.eyebrow} title={skills.title}>
      <div className="border-b border-border">
        {skillGroups.map((group) => (
          <SkillGroupRow
            key={group.id}
            title={skills.groups[group.id]}
            items={[...skills.extra[group.id], ...group.items]}
          />
        ))}
      </div>
    </Section>
  );
}
