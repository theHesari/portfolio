import { externalLinkProps } from "@/lib/external-link";
import type { Project } from "@/types/content";
import type { Dictionary } from "@/types/i18n";

interface ProjectLinksProps {
  project: Project;
  labels: Dictionary["projects"]["labels"];
}

/** Lucide "arrow-up-right", mirrored in RTL because it shows a direction. */
function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="rtl:-scale-x-100"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export function ProjectLinks({ project, labels }: ProjectLinksProps) {
  const links = [
    { href: project.demoUrl, label: labels.demo },
    { href: project.repoUrl, label: labels.repo },
  ].filter((link): link is { href: string; label: string } => !!link.href);

  if (links.length === 0) return null;

  return (
    <div className="mt-6 flex gap-6 border-t border-border pt-4 text-sm">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          {...externalLinkProps}
          className="inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover"
        >
          {link.label}
          <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}
