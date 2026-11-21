/**
 * Kokoro silently truncates any input over ~510 phoneme tokens, so every chunk must stay
 * well under that. English text averages ~1.2 phonemes per character; 300 chars leaves headroom
 * for numbers and abbreviations that expand when spoken.
 */
export const DEFAULT_MAX_CHUNK_CHARS = 300;

// A run of non-punctuation text plus its trailing clause punctuation, if any
const CLAUSE = /[^;:,—]+(?:[;:,—]+|$)/g;
const WHITESPACE = /\s+/;

/**
 * Splits text into speakable chunks: one per sentence, with any sentence longer than
 * `maxChars` broken further at clause punctuation, then at word boundaries.
 */
export function splitIntoChunks(text: string, maxChars: number = DEFAULT_MAX_CHUNK_CHARS): string[] {
    return splitSentences(text).flatMap(sentence => enforceMaxLength(sentence, maxChars));
}

/** Sentence segmentation via Intl.Segmenter, which (unlike kokoro-js's splitter) does not track quote balance. */
export function splitSentences(text: string): string[] {
    const segmenter = new Intl.Segmenter("en", { granularity: "sentence" });
    const segments = Array.from(segmenter.segment(text), s => s.segment.trim()).filter(s => s.length > 0);
    return rejoinNumericContinuations(segments);
}

/**
 * Intl.Segmenter breaks after abbreviations like "p." or "Fig." when a capitalised sentence follows,
 * leaving fragments such as "(Table 2, p." + "21).". A segment starting with a digit is almost always
 * such a continuation, so it is appended to the previous segment.
 */
function rejoinNumericContinuations(segments: string[]): string[] {
    const joined: string[] = [];
    for (const segment of segments) {
        const previous = joined.at(-1);
        if (previous !== undefined && /^\d/.test(segment) && previous.endsWith(".")) {
            joined[joined.length - 1] = `${previous} ${segment}`;
        } else {
            joined.push(segment);
        }
    }
    return joined;
}

function enforceMaxLength(sentence: string, maxChars: number): string[] {
    if (sentence.length <= maxChars) return [sentence];

    const rawClauses = sentence.match(CLAUSE) ?? [sentence];
    const clauses = rawClauses.map(c => c.trim()).filter(c => c.length > 0).flatMap(clause =>
        clause.length <= maxChars ? [clause] : splitAtWords(clause, maxChars)
    );
    return packPieces(clauses, maxChars);
}

function splitAtWords(clause: string, maxChars: number): string[] {
    const words = clause.split(WHITESPACE).flatMap(word =>
        word.length <= maxChars ? [word] : hardSlice(word, maxChars)
    );
    return packPieces(words, maxChars);
}

// Last resort for a single "word" longer than maxChars (e.g. a pasted URL or hash)
function hardSlice(word: string, maxChars: number): string[] {
    const slices: string[] = [];
    for (let i = 0; i < word.length; i += maxChars) slices.push(word.slice(i, i + maxChars));
    return slices;
}

/** Greedily joins consecutive pieces with a space while the result fits within maxChars. */
function packPieces(pieces: string[], maxChars: number): string[] {
    const chunks: string[] = [];
    let current = "";
    for (const piece of pieces) {
        const candidate = current ? `${current} ${piece}` : piece;
        if (candidate.length <= maxChars) {
            current = candidate;
        } else {
            if (current) chunks.push(current);
            current = piece;
        }
    }
    if (current) chunks.push(current);
    return chunks;
}
