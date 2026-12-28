import { describe, expect, it } from "vitest";
import { getAllAboutPages } from "./about";
import {
  formatAuthors,
  getReference,
  getSortedReferences,
  narrativeCitation,
  references,
  type Reference,
} from "./references";

const makeReference = (authors: string[], extra: Partial<Reference> = {}): Reference => ({
  authors,
  date: "2025",
  title: "A title",
  url: "https://example.org",
  ...extra,
});

describe("formatAuthors", () => {
  it("joins the last author with an ampersand", () => {
    expect(formatAuthors(makeReference(["Hull, L."]))).toBe("Hull, L.");
    expect(formatAuthors(makeReference(["Faraone, S. V.", "Larsson, H."]))).toBe("Faraone, S. V., & Larsson, H.");
  });

  it("shortens 21 or more authors with an ellipsis", () => {
    expect(formatAuthors(makeReference(["Bai, D.", "Yip, B."], { finalAuthor: "Sandin, S." }))).toBe(
      "Bai, D., Yip, B., . . . Sandin, S.",
    );
  });
});

describe("narrativeCitation", () => {
  it.each([
    [["World Health Organization"], "2025, September 17", "World Health Organization (2025)"],
    [["Faraone, S. V.", "Larsson, H."], "2019", "Faraone and Larsson (2019)"],
    [["Di Blasio, S.", "Shtrepi, L.", "Puglisi, G. E."], "2019", "Di Blasio et al. (2019)"],
    [["Acas"], "n.d.-a", "Acas (n.d.-a)"],
  ])("cites %j as APA does in a sentence", (authors, date, expected) => {
    expect(narrativeCitation(makeReference(authors, { date }))).toBe(expected);
  });
});

describe("references", () => {
  it("throws for an unknown id", () => {
    expect(() => getReference("missing2020")).toThrow("missing2020");
  });

  it("sorts by author", () => {
    const sorted = getSortedReferences(["zhang2025", "bai2019"]);
    expect(sorted.map(({ authors }) => authors[0])).toEqual(["Bai, D.", "Zhang, X."]);
  });

  it.each(Object.entries(references))("%s has a secure link and a valid author count", (_id, reference) => {
    expect(reference.url).toMatch(/^https:\/\//);
    if (reference.finalAuthor) expect(reference.authors).toHaveLength(19);
    else expect(reference.authors.length).toBeLessThanOrEqual(20);
  });
});

describe("about pages", () => {
  const pages = getAllAboutPages();
  const slugs = pages.map(({ slug }) => slug);

  it("finds nested pages", () => {
    expect(slugs).toContain("neurodivergence");
    expect(slugs).toContain("neurodivergence/what-helps-me");
  });

  it.each(pages)("$slug cites every reference it lists, and lists every one it cites", ({ content, references: ids }) => {
    const citations = ids.map((id) => narrativeCitation(getReference(id)));
    citations.forEach((citation) => expect(content).toContain(citation));

    // Headings carry years too, such as "Strengths in ADHD (2025)"
    const body = content.replace(/^#.*$/gm, "");
    const uncited = citations.reduce((text, citation) => text.replaceAll(citation, ""), body);
    expect(uncited).not.toMatch(/[A-Z][\w.-]* \((\d{4}|n\.d\.)/);
  });

  it.each(pages)("$slug follows the writing rules", ({ content }) => {
    expect(content).not.toContain("—");
    expect(content).not.toMatch(/proven by/i);
  });

  it.each(pages)("$slug only links to about pages that exist", ({ content }) => {
    const linked = [...content.matchAll(/\]\(\/about\/([^)#]+)\)/g)].map((match) => match[1]);
    linked.forEach((slug) => expect(slugs).toContain(slug));
  });
});
