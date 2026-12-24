export type ProjectStatus = "Working" | "In progress" | "Experiment";

export interface Project {
  slug: string;
  name: string;
  description: string;
  status: ProjectStatus;
  tech: string[];
  repoUrl: string;
  /** Extra link, such as a published package */
  extraLink?: { label: string; url: string };
}

const GITHUB_PROFILE_URL = "https://github.com/ks982579";

/** Shown on /projects in this order. */
export const projects: Project[] = [
  {
    slug: "life-sprint",
    name: "Life Sprint",
    description:
      "Plan your life the way software teams plan work: yearly and monthly backlogs, weekly sprints and a daily checklist. Tasks can sit in several backlogs at once.",
    status: "In progress",
    tech: ["C#", ".NET", "React", "TypeScript", "PostgreSQL", "Docker"],
    repoUrl: `${GITHUB_PROFILE_URL}/life-sprints-v2`,
  },
  {
    slug: "academia-search",
    name: "academia_search",
    description:
      "Search a personal library of academic papers from the terminal or Claude Code. It combines search by meaning with keyword search, and runs locally.",
    status: "Working",
    tech: ["Rust", "SurrealDB", "Ollama"],
    repoUrl: `${GITHUB_PROFILE_URL}/academic-search-rag`,
  },
  {
    slug: "local-research-agent",
    name: "Local Research Agent",
    description:
      "Give it a question and it finds papers on arXiv, Semantic Scholar and OpenAlex, reads them in chunks and writes an answer. The language model runs on your own machine.",
    status: "Experiment",
    tech: ["Python", "PyTorch", "Hugging Face"],
    repoUrl: `${GITHUB_PROFILE_URL}/local-research-agent`,
  },
  {
    slug: "class-flow",
    name: "class-flow",
    description:
      "A desktop app that combines class diagrams with flowcharts. Add your classes to a canvas, then connect their methods into named workflows.",
    status: "In progress",
    tech: ["Rust", "Tauri", "React", "TypeScript"],
    repoUrl: `${GITHUB_PROFILE_URL}/class-flow-tauri-rust`,
  },
  {
    slug: "text-word-diff-finder",
    name: "Text Word Diff Finder",
    description:
      "A small library that finds which words were added or removed between two pieces of text. It has no dependencies and can output highlighted HTML.",
    status: "Working",
    tech: ["TypeScript"],
    repoUrl: `${GITHUB_PROFILE_URL}/text-word-diff-finder-ts`,
    extraLink: { label: "npm", url: "https://www.npmjs.com/package/@ks982579/text-word-diff-finder" },
  },
  {
    slug: "autonomous-fact-checker",
    name: "Autonomous Fact Checker",
    description:
      "A Master's degree project that helps people judge whether claims in social media posts are true. Trained models do the checking, and a Chrome extension shows the results.",
    status: "Experiment",
    tech: ["Python", "Jupyter", "TypeScript"],
    repoUrl: `${GITHUB_PROFILE_URL}/iu-autonomous-fact-checker`,
  },
  {
    slug: "rust-quiz-app",
    name: "Rust Quiz App",
    description:
      "A full-stack quiz app for making and practising your own quizzes, built entirely in Rust. I made it for my Master's degree as a way to learn the language.",
    status: "Working",
    tech: ["Rust", "Actix Web", "Leptos", "SurrealDB", "Docker"],
    repoUrl: `${GITHUB_PROFILE_URL}/rust-quiz-web-app`,
  },
  {
    slug: "stand-up-extensions",
    name: "Stand-Up Extensions",
    description:
      "A Chrome extension for daily stand-ups. It shuffles the speaking order, ticks people off as they finish and keeps a parking lot for later topics.",
    status: "Working",
    tech: ["JavaScript", "Chrome Extensions"],
    repoUrl: `${GITHUB_PROFILE_URL}/stand-up-extensions`,
  },
  {
    slug: "this-website",
    name: "This Website",
    description:
      "My portfolio, notes and everyday tools, including text to speech for pasted text, PDFs and Markdown. The speech tools run in your browser.",
    status: "Working",
    tech: ["TypeScript", "Next.js", "React", "Tailwind CSS"],
    repoUrl: `${GITHUB_PROFILE_URL}/sullivansoftware-dot-dev`,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
