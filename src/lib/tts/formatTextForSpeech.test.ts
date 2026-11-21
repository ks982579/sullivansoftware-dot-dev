import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { cleanPdfText, formatTextForSpeech, rejoinBrokenWords } from "./formatTextForSpeech";

describe("formatTextForSpeech", () => {
    it("strips bold, italics, inline code and headings", () => {
        expect(formatTextForSpeech("# Title\n\n**bold** *it* `code`")).toBe("Title\n\nbold it code");
    });

    it("keeps underscores inside snake_case identifiers", () => {
        expect(formatTextForSpeech("folder `capability_of_llm-based_ai__case_study`")).toBe(
            "folder capability_of_llm-based_ai__case_study"
        );
    });

    it("still removes underscore emphasis at word edges", () => {
        expect(formatTextForSpeech("an _italic_ and __bold__ word")).toBe("an italic and bold word");
    });

    it("keeps paragraph breaks so headings stay separate", () => {
        expect(formatTextForSpeech("**Primer**\n\n- What it is: a study.")).toBe("Primer\n\nWhat it is: a study.");
    });

    it("joins PDF line wraps within a paragraph", () => {
        expect(formatTextForSpeech("a sentence that\nwraps across\nlines.")).toBe("a sentence that wraps across lines.");
    });

    it("rejoins words hyphenated across a line break", () => {
        expect(formatTextForSpeech("verbal-\nisation")).toBe("verbalisation");
    });

    it("removes list markers and bracketed references", () => {
        expect(formatTextForSpeech("- one [1]\n1. two [Smith 2020]")).toBe("one  two ");
    });

    it("keeps link text and drops the URL", () => {
        expect(formatTextForSpeech("see [the docs](https://example.com)")).toBe("see the docs");
    });
});

describe("rejoinBrokenWords", () => {
    it.each([
        ["educa- tion", "education"],
        ["educa-\ntion", "education"],
        ["educa- \n  tion", "education"],
        ["educa-\r\ntion", "education"],
        ["anti- plagiarism", "antiplagiarism"],
    ])("joins %j", (input, expected) => {
        expect(rejoinBrokenWords(input)).toBe(expected);
    });

    it.each([
        "anti-plagiarism",
        "plug-ins",
        "pre- and post-processing",
        "first- or second-order",
        "short- to long-term",
        "Smith- Jones",
        "COVID- 19",
        "educa-\n\ntion",
        "a list - item",
    ])("leaves %j unchanged", input => {
        expect(rejoinBrokenWords(input)).toBe(input);
    });

    it("does not treat words merely starting with and/or/to as suspended hyphens", () => {
        expect(rejoinBrokenWords("hy- drogen or- ganic to- pology an- dante")).toBe("hydrogen organic topology andante");
    });
});

describe("formatTextForSpeech on a PDF paragraph with line-break hyphens", () => {
    const raw = readFileSync(new URL("./__fixtures__/pdf-hyphenation.txt", import.meta.url), "utf8");
    const spoken = formatTextForSpeech(raw);

    it("rejoins every broken word", () => {
        expect(spoken).toContain("math education and sciences");
        expect(spoken).toContain("mathematical notation, e.g.");
        expect(spoken).toContain("anti-plagiarism systems");
        expect(spoken).not.toMatch(/[a-z]- [a-z]/);
    });

    it("keeps real compound hyphens", () => {
        expect(spoken).toContain("plug-ins");
        expect(spoken).toContain("computer-aided");
    });
});

describe("cleanPdfText", () => {
    it("rejoins broken words and wrapped lines but keeps Markdown and citations", () => {
        expect(cleanPdfText("**Bold** educa-\ntion and\nsys- tems [5].\n\nNext para.")).toBe(
            "**Bold** education and systems [5].\n\nNext para."
        );
    });
});
