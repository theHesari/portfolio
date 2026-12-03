export type SectionId =
  | "about"
  | "experience"
  | "skills"
  | "projects"
  | "contact";

export type SkillGroupId = "ml" | "llm" | "data" | "backend" | "viz" | "design";

export type ExperienceId = "dgshahr" | "freelance" | "finitx" | "launchpath";

export type ProjectId =
  | "llm-chatbot"
  | "digikala-hackathon"
  | "breast-cancer-yolo"
  | "wrestling-hackathon";

/** Where the work came from; shown as a label and the reason a link may be missing. */
export type ProjectKind = "company" | "freelance" | "competition";

export type SocialId = "email" | "linkedin";

export type ResultId = "npl" | "response";

export interface SkillGroup {
  id: SkillGroupId;
  /** Tool and product names only; translatable skills live in the dictionary. */
  items: string[];
}

export interface Experience {
  id: ExperienceId;
  /** Tools used in the role; role text and bullets live in the dictionary. */
  tools: string[];
}

export interface Project {
  id: ProjectId;
  kind: ProjectKind;
  tech: string[];
  repoUrl?: string;
  demoUrl?: string;
}

/** A before/after pair drawn as two bars; the numbers only set the bar lengths. */
export interface Result {
  id: ResultId;
  before: number;
  after: number;
}

export interface Social {
  id: SocialId;
  href: string;
  /** Text shown under the label, e.g. the email address. */
  display: string;
}
