import { TagList } from "@/components/ui/TagList";

interface SkillGroupRowProps {
  title: string;
  items: string[];
}

/** A ruled row (title beside its tags) so Skills reads differently from the Projects cards. */
export function SkillGroupRow({ title, items }: SkillGroupRowProps) {
  return (
    <article className="grid gap-4 border-t border-border py-6 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
      <h3 className="font-medium">{title}</h3>
      <TagList items={items} />
    </article>
  );
}
