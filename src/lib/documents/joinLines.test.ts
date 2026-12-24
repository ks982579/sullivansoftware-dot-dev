import { describe, expect, it } from 'vitest';
import { joinLines } from './joinLines';

describe('joinLines', () => {
    it('joins wrapped lines with a space', () => {
        expect(joinLines(['one two', 'three'])).toBe('one two three');
    });

    it('rejoins a word hyphenated across lines', () => {
        expect(joinLines(['the educa-', 'tion sys-', 'tem'])).toBe('the education system');
    });

    it('keeps a hyphen that does not split a word', () => {
        expect(joinLines(['pages 10-', '12 and -', 'dash'])).toBe('pages 10- 12 and - dash');
    });

    it('returns an empty string for no lines', () => {
        expect(joinLines([])).toBe('');
    });
});
