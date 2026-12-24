import type { ContentBlock, ExtractedDocument } from './contentBlocks';

/** Splits plain text or Markdown into one paragraph block per blank-line-separated section. */
export function extractFromText(raw: string): ExtractedDocument {
    const blocks: ContentBlock[] = raw
        .replace(/\r\n?/g, '\n')
        .split(/\n{2,}/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((text, index) => ({
            type: 'text',
            subtype: 'paragraph',
            text,
            pageNum: 1,
            id: `b-1-${index}`,
        }));
    return { blocks, numPages: 1 };
}
