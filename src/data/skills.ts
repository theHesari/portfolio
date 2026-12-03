import type { SkillGroup } from "@/types/content";

/**
 * Proper names only (tools, libraries, products), so they read the same in
 * every language. Generic skills such as "Statistics" are translated in
 * `skills.extra` of the dictionaries.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "ml",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "Keras",
      "TensorFlow",
      "PyTorch",
      "YOLO",
      "NLTK",
      "Hazm",
      "Hugging Face",
      "MLflow",
    ],
  },
  {
    id: "llm",
    items: ["LangChain", "LangGraph", "Google ADK", "Langfuse"],
  },
  {
    id: "data",
    items: [
      "ClickHouse",
      "PostgreSQL",
      "MongoDB",
      "Airflow",
      "n8n",
      "Celery",
      "Redis",
    ],
  },
  {
    id: "backend",
    items: [
      "Python",
      "FastAPI",
      "Django",
      "React",
      "HTML/CSS/JS",
      "WordPress",
      "Docker",
      "Git",
      "AWS",
    ],
  },
  {
    id: "viz",
    items: [
      "Metabase",
      "Grafana",
      "Prometheus",
      "Streamlit",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    id: "design",
    items: ["Photoshop", "Illustrator"],
  },
];
