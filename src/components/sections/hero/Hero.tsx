import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { enterStep } from "@/lib/motion";
import type { Dictionary } from "@/types/i18n";
import { HeroResults } from "./HeroResults";

export function Hero({ hero }: { hero: Dictionary["hero"] }) {
  return (
    <section className="pt-12 pb-16 sm:pt-24 lg:pb-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="enter font-mono text-sm text-muted" style={enterStep(0)}>
            {hero.name} · {hero.role}
          </p>
          <h1
            className="enter mt-6 text-balance text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.25rem] rtl:text-3xl sm:rtl:text-4xl lg:rtl:text-[2.5rem]"
            style={enterStep(1)}
          >
            {hero.headline}
          </h1>
          <p
            className="enter mt-6 max-w-xl text-lg leading-7 text-secondary"
            style={enterStep(2)}
          >
            {hero.sub}
          </p>
          <div className="enter mt-10 flex flex-wrap gap-3" style={enterStep(3)}>
            <ButtonLink href="#projects">{hero.ctaProjects}</ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              {hero.ctaContact}
            </ButtonLink>
          </div>
        </div>
        <HeroResults results={hero.results} />
      </Container>
    </section>
  );
}
