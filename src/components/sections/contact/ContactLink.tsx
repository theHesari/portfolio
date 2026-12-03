import { externalLinkProps } from "@/lib/external-link";
import type { Social } from "@/types/content";

interface ContactLinkProps {
  social: Social;
  label: string;
}

export function ContactLink({ social, label }: ContactLinkProps) {
  const isExternal = social.href.startsWith("http");

  return (
    <a
      href={social.href}
      {...(isExternal && externalLinkProps)}
      className="block rounded-xl border border-border bg-surface p-6 transition-colors hover:border-foreground/30"
    >
      <span className="text-sm text-muted">{label}</span>
      {/* plaintext: the Latin address reads left-to-right but the card keeps the page's alignment. */}
      <span className="mt-1 block break-all font-medium [unicode-bidi:plaintext]">
        {social.display}
      </span>
    </a>
  );
}
