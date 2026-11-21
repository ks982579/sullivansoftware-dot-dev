import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DEFAULT_MAX_CHUNK_CHARS, splitIntoChunks, splitSentences } from "./splitIntoChunks";
import { formatTextForSpeech } from "./formatTextForSpeech";

const normaliseWhitespace = (s: string): string => s.replace(/\s+/g, " ").trim();

describe("splitSentences", () => {
    it("splits on sentence-ending punctuation", () => {
        expect(splitSentences("One. Two! Three?")).toEqual(["One.", "Two!", "Three?"]);
    });

    it("keeps splitting after a trailing possessive apostrophe", () => {
        // Regression: kokoro-js's TextSplitterStream treats "authors' " as an unclosed quote
        const sentences = splitSentences("The authors' tool works. It is fast. It is small.");
        expect(sentences).toEqual(["The authors' tool works.", "It is fast.", "It is small."]);
    });

    it("keeps splitting after an unmatched double quote", () => {
        expect(splitSentences('He said "hello. Then left. The end.')).toHaveLength(3);
    });

    it("does not split on page abbreviations followed by numbers", () => {
        expect(splitSentences("See (pp. 18–19) for details. Next.")).toEqual([
            "See (pp. 18–19) for details.",
            "Next.",
        ]);
    });

    it("rejoins a page reference split before a capitalised sentence", () => {
        expect(splitSentences("Each formula has a reference (Table 2, p. 21). The design follows.")).toEqual([
            "Each formula has a reference (Table 2, p. 21).",
            "The design follows.",
        ]);
    });

    it("treats paragraph breaks as boundaries even without punctuation", () => {
        expect(splitSentences("Primer\n\nWhat it is: a study.")).toEqual(["Primer", "What it is: a study."]);
    });

    it("returns nothing for blank input", () => {
        expect(splitSentences("   \n\n  ")).toEqual([]);
    });
});

describe("splitIntoChunks", () => {
    it("leaves short sentences untouched", () => {
        expect(splitIntoChunks("Short one. Short two.")).toEqual(["Short one.", "Short two."]);
    });

    it("breaks an over-long sentence at clause punctuation first", () => {
        const sentence = "alpha beta gamma, delta epsilon zeta; eta theta iota.";
        expect(splitIntoChunks(sentence, 25)).toEqual([
            "alpha beta gamma,",
            "delta epsilon zeta;",
            "eta theta iota.",
        ]);
    });

    it("packs adjacent clauses together when they fit", () => {
        expect(splitIntoChunks("a, b, c, d.", 6)).toEqual(["a, b,", "c, d."]);
    });

    it("falls back to word boundaries for a long clause with no punctuation", () => {
        const chunks = splitIntoChunks("one two three four five six seven eight nine ten", 15);
        expect(chunks.every(c => c.length <= 15)).toBe(true);
        expect(chunks.join(" ")).toBe("one two three four five six seven eight nine ten");
    });

    it("hard-slices a single word longer than the limit", () => {
        expect(splitIntoChunks("x".repeat(25), 10)).toEqual(["x".repeat(10), "x".repeat(10), "x".repeat(5)]);
    });

    it("never exceeds the default limit on a very long unpunctuated run", () => {
        const text = Array.from({ length: 400 }, (_, i) => `word${i}`).join(" ");
        const chunks = splitIntoChunks(text);
        expect(chunks.every(c => c.length <= DEFAULT_MAX_CHUNK_CHARS)).toBe(true);
        expect(chunks.join(" ")).toBe(text);
    });
});

describe("format + split pipeline on the text that failed in /tts", () => {
    const raw = readFileSync(new URL("./__fixtures__/unmatched-apostrophe.md", import.meta.url), "utf8");
    const chunks = splitIntoChunks(formatTextForSpeech(raw));

    it("keeps every chunk within the Kokoro-safe limit", () => {
        expect(chunks.every(c => c.length <= DEFAULT_MAX_CHUNK_CHARS)).toBe(true);
    });

    it("ends with the final sentence as its own chunk", () => {
        expect(chunks.at(-1)).toBe("Read when you are ready, and ask as you go.");
    });

    it("keeps page references attached to their sentence", () => {
        expect(chunks).toContain(
            "The comparison: their own rule-based tool, Equation Wizard, supplies the reference sentence for each formula (Table 2, p. 21)."
        );
    });

    it("splits after the authors' apostrophe", () => {
        expect(chunks).toContain("Repeatability: whether the same prompt gives the same sentence on another run.");
    });

    it("loses no text between formatting and chunking", () => {
        expect(normaliseWhitespace(chunks.join(" "))).toBe(normaliseWhitespace(formatTextForSpeech(raw)));
    });
});
