import type { Experience } from "@/types/content";

/** Newest first. Tools come straight from each role's "Technologies" line in the CV. */
export const experience: Experience[] = [
  {
    id: "dgshahr",
    tools: [
      "ClickHouse",
      "PostgreSQL",
      "n8n",
      "Metabase",
      "Python",
      "DNN",
      "XGBoost",
      "LightGBM",
      "MLflow",
      "Airflow",
      "FastAPI",
      "Google ADK",
      "Celery",
      "React",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    id: "freelance",
    tools: ["Python", "LangGraph", "Langfuse", "LLM", "RBAC", "API"],
  },
  {
    id: "finitx",
    tools: [
      "Python",
      "PyTorch",
      "Pandas",
      "LLM",
      "DALL-E",
      "AWS",
      "Vector DB",
      "Relational DB",
    ],
  },
  {
    id: "launchpath",
    tools: ["WordPress", "Django", "HTML/CSS/JS", "Photoshop", "Illustrator"],
  },
];
