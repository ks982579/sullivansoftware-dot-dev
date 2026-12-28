import fs from "fs";
import path from "path";
import matter from "gray-matter";

const aboutDirectory = path.join(process.cwd(), "src/content/about");

export interface AboutPage {
  /** Path under /about, such as "neurodivergence/autism". */
  slug: string;
  title: string;
  description: string;
  date: string;
  reviewed?: string;
  author?: string;
  tags: string[];
  draft: boolean;
  icon?: string;
  references: string[];
  content: string;
}

const listMarkdownFiles = (directory: string): string[] =>
  fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return listMarkdownFiles(fullPath);
    return entry.name.endsWith(".md") ? [fullPath] : [];
  });

const toSlug = (filePath: string): string =>
  path.relative(aboutDirectory, filePath).replace(/\.md$/, "").split(path.sep).join("/");

const readAboutPage = (filePath: string): AboutPage => {
  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  return {
    slug: toSlug(filePath),
    title: data.title,
    description: data.description,
    date: data.date,
    reviewed: data.reviewed,
    author: data.author,
    tags: data.tags ?? [],
    draft: data.draft ?? false,
    icon: data.icon,
    references: data.references ?? [],
    content,
  };
};

export function getAllAboutPages(): AboutPage[] {
  if (!fs.existsSync(aboutDirectory)) return [];

  return listMarkdownFiles(aboutDirectory)
    .map(readAboutPage)
    .filter((page) => !page.draft)
    .sort((a, b) => a.title.localeCompare(b.title));
}

// Looks the slug up in the list so a URL can never reach a file outside the folder
export function getAboutPageBySlug(slug: string): AboutPage | null {
  return getAllAboutPages().find((page) => page.slug === slug) ?? null;
}

export function getParentAboutPage(slug: string): AboutPage | null {
  const parentSlug = slug.split("/").slice(0, -1).join("/");
  return parentSlug ? getAboutPageBySlug(parentSlug) : null;
}
