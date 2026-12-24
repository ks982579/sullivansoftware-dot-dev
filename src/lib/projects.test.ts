import { describe, expect, it } from "vitest";
import { projects } from "./projects";

describe("projects", () => {
  it("has a unique slug for every project", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(projects)("$name has a description, tech and secure links", ({ description, tech, repoUrl, extraLink }) => {
    expect(description).not.toBe("");
    expect(tech.length).toBeGreaterThan(0);
    expect(repoUrl).toMatch(/^https:\/\/github\.com\/ks982579\/[\w-]+$/);
    if (extraLink) expect(extraLink.url).toMatch(/^https:\/\//);
  });
});
