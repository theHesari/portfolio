import { Section } from "@/components/ui/Section";
import { socials } from "@/data/socials";
import type { Dictionary } from "@/types/i18n";
import { ContactLink } from "./ContactLink";

export function Contact({ contact }: { contact: Dictionary["contact"] }) {
  return (
    <Section id="contact" eyebrow={contact.eyebrow} title={contact.title}>
      <p className="max-w-2xl text-lg leading-relaxed">{contact.text}</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
        {socials.map((social) => (
          <li key={social.id}>
            <ContactLink social={social} label={contact.labels[social.id]} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
