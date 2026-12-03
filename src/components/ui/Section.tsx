import type { ReactNode } from "react";
import type { SectionId } from "@/types/content";
import { Container } from "./Container";
import { SectionMark } from "./SectionMark";

interface SectionProps {
  id: SectionId;
  eyebrow: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <Container>
        <p className="mb-4 flex items-center gap-3 font-mono text-sm text-muted">
          <SectionMark />
          {eyebrow}
        </p>
        <h2 className="mb-12 text-3xl font-medium tracking-tight sm:text-4xl">
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}
