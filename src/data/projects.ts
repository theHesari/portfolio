import type { Project } from "@/types/content";

/**
 * Language-neutral project facts. Titles and descriptions live in the
 * dictionaries (`projects.items[id]`).
 *
 * `tech` lists only tools the CV names for that exact project. Where the CV
 * names none, it stays empty rather than guessing.
 *
 * Company work cannot be linked. Add `repoUrl` / `demoUrl` to a project as
 * soon as a public repo or demo exists; the row shows the links itself.
 */
export const projects: Project[] = [
  {
    id: "llm-chatbot",
    kind: "freelance",
    tech: ["Python", "LangGraph", "Langfuse", "RBAC"],
  },
  { id: "digikala-hackathon", kind: "competition", tech: [] },
  { id: "breast-cancer-yolo", kind: "competition", tech: ["YOLO", "Kaggle"] },
  { id: "wrestling-hackathon", kind: "competition", tech: [] },
];
