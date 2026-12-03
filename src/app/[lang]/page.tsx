import { About } from "@/components/sections/about/About";
import { Contact } from "@/components/sections/contact/Contact";
import { Experience } from "@/components/sections/experience/Experience";
import { Hero } from "@/components/sections/hero/Hero";
import { Projects } from "@/components/sections/projects/Projects";
import { Skills } from "@/components/sections/skills/Skills";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import { socials } from "@/data/socials";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { siteUrl } from "@/lib/site";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const profiles = socials
    .filter((social) => social.href.startsWith("http"))
    .map((social) => social.href);

  return (
    <>
      <PersonJsonLd
        name={dict.hero.name}
        jobTitle={dict.hero.role}
        url={`${siteUrl}/${locale}`}
        sameAs={profiles}
      />
      <Hero hero={dict.hero} />
      <About about={dict.about} />
      <Experience experience={dict.experience} />
      <Skills skills={dict.skills} />
      <Projects projects={dict.projects} />
      <Contact contact={dict.contact} />
    </>
  );
}
