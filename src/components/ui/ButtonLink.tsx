import type { ReactNode } from "react";
import { externalLinkProps } from "@/lib/external-link";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
}

const styles = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  secondary: "border border-border bg-surface hover:bg-raised",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(external && externalLinkProps)}
      className={`inline-flex h-12 items-center justify-center rounded-[10px] px-5 text-sm font-medium transition-colors ${styles[variant]}`}
    >
      {children}
    </a>
  );
}
