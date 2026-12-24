import { describe, expect, it } from "vitest";
import { countCourses, educationData, getAllEducationSlugs, getEducationBySlug } from "./education";
import { getProjectBySlug } from "./projects";

const allCourses = educationData.flatMap((edu) => edu.courseGroups.flatMap((group) => group.courses));

describe("education", () => {
  it("finds every entry by its slug", () => {
    for (const slug of getAllEducationSlugs()) expect(getEducationBySlug(slug)?.slug).toBe(slug);
    expect(getEducationBySlug("missing")).toBeUndefined();
  });

  it("counts courses across groups", () => {
    const [firstEntry] = educationData;
    const expected = firstEntry.courseGroups.flatMap((group) => group.courses).length;
    expect(countCourses(firstEntry)).toBe(expected);
  });

  it("has unique course ids", () => {
    expect(new Set(allCourses.map((course) => course.id)).size).toBe(allCourses.length);
  });

  it("has no placeholder descriptions", () => {
    for (const course of allCourses) expect(course.description).not.toMatch(/coming soon|in progress\.\.\.|to do/i);
  });

  it("only links to projects that exist", () => {
    for (const { projectSlug } of allCourses) {
      if (projectSlug) expect(getProjectBySlug(projectSlug), projectSlug).toBeDefined();
    }
  });
});
