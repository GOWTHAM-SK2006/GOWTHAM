// ─────────────────────────────────────────────────────────────────────────────
// SKILLS DATA
// Edit this file to update the Skills section.
// ─────────────────────────────────────────────────────────────────────────────

export type SkillGroup = "ai" | "core";

export type SkillIconName =
  | "Brain"
  | "Sparkles"
  | "Bot"
  | "Layers"
  | "Cpu"
  | "Eye"
  | "Code2"
  | "Monitor"
  | "Server"
  | "Database"
  | "Wrench";

export interface SkillCategory {
  id: string;
  group: SkillGroup;
  label: string;
  description: string;
  icon: SkillIconName;
  skills: string[];
}

export const skillGroups: { id: SkillGroup; label: string; description: string }[] = [
  {
    id: "ai",
    label: "AI & Intelligent Systems",
    description: "Machine learning, LLM applications, agentic workflows, RAG and computer vision.",
  },
  {
    id: "core",
    label: "Core Software Engineering",
    description: "Languages, full-stack web frameworks, databases and developer tooling.",
  },
];

export const skillCategories: SkillCategory[] = [
  // ─── AI & Intelligent Systems ──────────────────────────────────────────────
  {
    id: "aiml",
    group: "ai",
    label: "AI & Machine Learning",
    description: "Core ML workflows, data analysis and model evaluation.",
    icon: "Brain",
    skills: [
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Supervised Learning",
      "Deep Learning",
      "Model Evaluation",
      "Data Analysis",
      "AI Application Development",
    ],
  },
  {
    id: "genai",
    group: "ai",
    label: "Generative AI & LLMs",
    description: "LLM integration, structured outputs and multimodal AI apps.",
    icon: "Sparkles",
    skills: [
      "LLMs",
      "OpenAI API",
      "Prompt Engineering",
      "Function Calling",
      "Structured Outputs",
      "Multimodal AI",
    ],
  },
  {
    id: "agentic-ai",
    group: "ai",
    label: "Agentic AI",
    description: "Autonomous workflows, tool use and multi-agent orchestration.",
    icon: "Bot",
    skills: [
      "OpenAI Agents SDK",
      "LangGraph",
      "AI Agents",
      "Tool Calling",
      "Multi-Agent Systems",
      "MCP",
    ],
  },
  {
    id: "rag-vector",
    group: "ai",
    label: "RAG & Vector Databases",
    description: "Retrieval-Augmented Generation, semantic search and vector stores.",
    icon: "Layers",
    skills: [
      "RAG",
      "Embeddings",
      "Semantic Search",
      "FAISS",
      "ChromaDB",
      "pgvector",
    ],
  },
  {
    id: "ai-backend",
    group: "ai",
    label: "AI Backend Development",
    description: "Model serving, async inference APIs and real-time streaming.",
    icon: "Cpu",
    skills: [
      "FastAPI",
      "AI API Integration",
      "Model Serving",
      "Async Processing",
      "WebSockets",
    ],
  },
  {
    id: "computer-vision",
    group: "ai",
    label: "Computer Vision",
    description: "Object detection, image processing and real-time video analytics.",
    icon: "Eye",
    skills: [
      "OpenCV",
      "YOLO",
      "Object Detection",
      "Image Processing",
      "Real-Time Video Analytics",
    ],
  },

  // ─── Core Software Engineering ─────────────────────────────────────────────
  {
    id: "programming",
    group: "core",
    label: "Programming Languages",
    description: "Primary languages for backend, scripting and AI work.",
    icon: "Code2",
    skills: ["Java", "Python"],
  },
  {
    id: "frontend",
    group: "core",
    label: "Frontend",
    description: "Responsive interfaces and modern React / Next.js web apps.",
    icon: "Monitor",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    group: "core",
    label: "Backend",
    description: "Structured APIs and server-side application architecture.",
    icon: "Server",
    skills: ["Spring Boot", "REST APIs"],
  },
  {
    id: "database",
    group: "core",
    label: "Database",
    description: "Relational data modelling and SQL querying.",
    icon: "Database",
    skills: ["SQL", "PostgreSQL", "MySQL"],
  },
  {
    id: "tools",
    group: "core",
    label: "Tools & Platforms",
    description: "Version control, IDEs and containerized workflows.",
    icon: "Wrench",
    skills: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Docker"],
  },
];
