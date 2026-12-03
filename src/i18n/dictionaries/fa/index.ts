import type { Dictionary } from "@/types/i18n";
import about from "./about.json";
import common from "./common.json";
import contact from "./contact.json";
import experience from "./experience.json";
import hero from "./hero.json";
import projects from "./projects.json";
import skills from "./skills.json";

const fa = {
  common,
  hero,
  about,
  experience,
  skills,
  projects,
  contact,
} satisfies Dictionary;

export default fa;
