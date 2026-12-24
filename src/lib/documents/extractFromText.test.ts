import { describe, expect, it } from 'vitest';
import { extractFromText } from './extractFromText';

describe('extractFromText', () => {
    it('makes one paragraph per blank-line-separated section', () => {
        const { blocks, numPages } = extractFromText('First line\nstill first\n\n\n  Second  \n\n');
        expect(numPages).toBe(1);
        expect(blocks).toEqual([
            { type: 'text', subtype: 'paragraph', text: 'First line\nstill first', pageNum: 1, id: 'b-1-0' },
            { type: 'text', subtype: 'paragraph', text: 'Second', pageNum: 1, id: 'b-1-1' },
        ]);
    });

    it('returns no blocks for blank text', () => {
        expect(extractFromText(' \n\n ').blocks).toEqual([]);
    });
});
