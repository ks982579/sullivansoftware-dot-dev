/**
 * Strips Markdown syntax and PDF line-wrap artifacts so text reads naturally aloud.
 * Paragraph breaks (blank lines) are kept as "\n\n" so sentence splitting treats
 * headings and list blocks as separate chunks instead of merging them into the next sentence.
 */
export function formatTextForSpeech(text: string): string {
    text = stripMarkdown(text);
    text = cleanPdfText(text);
    // Reference markers such as [12] or [Smith 2020]
    text = text.replace(/\[[^\]]*\]/g, "");
    return text;
}

/**
 * Matches a PDF line-break hyphen: a letter, "-", then spaces or a single line break (never a blank
 * line), followed by a lowercase letter. Copy-paste often turns the break into a space ("educa- tion").
 * The lookahead skips suspended hyphens such as "pre- and post-processing" or "short- to long-term".
 */
const BROKEN_WORD = /([A-Za-zÀ-ÖØ-öø-ÿ])-(?:[ \t]+|[ \t]*\r?\n[ \t]*)(?!(?:and|or|nor|to)\b)(?=[a-zß-öø-ÿ])/g;

/** PDF copy-paste cleanup shared by speech and the /tts "Copy Cleaned Text" button. */
export function cleanPdfText(text: string): string {
    return joinWrappedLines(rejoinBrokenWords(text));
}

/** Rejoins words a PDF hyphenated across lines, e.g. "educa- tion" → "education". */
export function rejoinBrokenWords(text: string): string {
    return text.replace(BROKEN_WORD, "$1");
}

function stripMarkdown(text: string): string {
    // Images and links: keep the visible text, discard the URL
    text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1");
    text = text.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
    text = text.replace(/```[^\n]*\n([\s\S]*?)```/g, "$1");
    text = text.replace(/`([^`]*)`/g, "$1");
    text = text.replace(/^#{1,6}\s+/gm, "");
    text = text.replace(/\*\*([\s\S]*?)\*\*/g, "$1");
    // Underscore emphasis only at word edges, so snake_case names keep their underscores
    text = text.replace(/(^|[^A-Za-z0-9_])__([^_\n]+?)__(?![A-Za-z0-9_])/g, "$1$2");
    text = text.replace(/\*([\s\S]*?)\*/g, "$1");
    text = text.replace(/(^|[^A-Za-z0-9_])_([^_\n]+?)_(?![A-Za-z0-9_])/g, "$1$2");
    text = text.replace(/~~([\s\S]*?)~~/g, "$1");
    text = text.replace(/^>\s*/gm, "");
    text = text.replace(/^[-*_]{3,}\s*$/gm, "");
    // Table separator rows (|---|---|), then remaining cell pipes
    text = text.replace(/^\|?[\s\-:|]+\|[\s\-:|]*\|?\s*$/gm, "");
    text = text.replace(/\|/g, " ");
    // [ \t] not \s: \s would also consume the blank line before a list, merging it into the previous paragraph
    text = text.replace(/^[ \t]*[-*+][ \t]+/gm, "");
    text = text.replace(/^[ \t]*\d+\.[ \t]+/gm, "");
    return text;
}

/** Joins lines within a paragraph with spaces (PDF line wraps) while keeping blank-line paragraph breaks. */
function joinWrappedLines(text: string): string {
    return text
        .split(/\n\s*\n/)
        .map(paragraph => paragraph.split("\n").map(line => line.trim()).filter(Boolean).join(" "))
        .filter(paragraph => paragraph.length > 0)
        .join("\n\n");
}
