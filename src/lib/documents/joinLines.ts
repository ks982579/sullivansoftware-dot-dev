const ENDS_WITH_BROKEN_WORD = /[a-zA-Z]-$/;
const STARTS_WITH_LETTER = /^[a-zA-Z]/;

/** Joins wrapped lines, rejoining words hyphenated across a line break so they are read whole. */
export function joinLines(lines: string[]): string {
    return lines.reduce((joined, line, index) => {
        if (index === 0) return line;
        if (ENDS_WITH_BROKEN_WORD.test(joined) && STARTS_WITH_LETTER.test(line)) {
            return joined.slice(0, -1) + line;
        }
        return `${joined} ${line}`;
    }, '');
}
