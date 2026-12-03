import { Tag } from "./Tag";

interface TagListProps {
  items: string[];
  className?: string;
}

export function TagList({ items, className = "" }: TagListProps) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
