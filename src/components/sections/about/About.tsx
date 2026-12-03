import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/TagList";
import type { Dictionary } from "@/types/i18n";

export function About({ about }: { about: Dictionary["about"] }) {
  return (
    <Section id="about" eyebrow={about.eyebrow} title={about.title}>
      <div className="max-w-3xl space-y-5 text-lg leading-8">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <h3 className="mt-12 mb-4 text-sm font-medium text-muted">
        {about.interestsTitle}
      </h3>
      <TagList items={about.interests} />
    </Section>
  );
}
