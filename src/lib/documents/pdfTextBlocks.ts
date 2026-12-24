import type { TextContent } from './contentBlocks';
import { joinLines } from './joinLines';
import type { BBox, Positioned } from './placeImages';

interface MupdfLine {
    text: string;
    font?: { family?: string; weight?: string; size?: number };
}

interface MupdfTextNode {
    type: 'text';
    bbox: BBox;
    lines: MupdfLine[];
}

interface MupdfStructureNode {
    type: 'structure';
    std?: string;
    contents?: MupdfNode[];
}

interface MupdfImageNode {
    type: 'image';
    bbox: BBox;
}

/** A node of MuPDF's `StructuredText.asJSON()` output. */
export type MupdfNode = MupdfTextNode | MupdfStructureNode | MupdfImageNode;

const HEADING_TAG = /^H\d*$/;
const HEADING_MIN_SIZE = 14;

function collectTextNodes(node: MupdfNode): MupdfTextNode[] {
    if (node.type === 'text') return [node];
    if (node.type === 'structure') return (node.contents ?? []).flatMap(collectTextNodes);
    return [];
}

function unionBBox(boxes: BBox[]): BBox {
    const x = Math.min(...boxes.map((box) => box.x));
    const y = Math.min(...boxes.map((box) => box.y));
    const right = Math.max(...boxes.map((box) => box.x + box.w));
    const bottom = Math.max(...boxes.map((box) => box.y + box.h));
    return { x, y, w: right - x, h: bottom - y };
}

function shareOf(lines: MupdfLine[], matches: (line: MupdfLine) => boolean): number {
    return lines.filter(matches).length / lines.length;
}

function isMono(line: MupdfLine): boolean {
    return (line.font?.family ?? '').toLowerCase().includes('mono');
}

function isBold(line: MupdfLine): boolean {
    return (line.font?.weight ?? '').toLowerCase() === 'bold';
}

function headingLevel(tag: string, maxSize: number): 1 | 2 | 3 {
    const tagLevel = Number(tag.slice(1));
    if (tagLevel === 1 || tagLevel === 2 || tagLevel === 3) return tagLevel;
    if (maxSize >= 24) return 1;
    return maxSize >= 18 ? 2 : 3;
}

function classifyLines(lines: MupdfLine[], tag: string): TextContent {
    const texts = lines.map((line) => line.text.trim());
    if (shareOf(lines, isMono) > 0.8) {
        return { type: 'text', subtype: 'code', text: texts.join('\n') };
    }

    const text = joinLines(texts);
    const maxSize = Math.max(...lines.map((line) => line.font?.size ?? 0));
    const isShortAndBold = lines.length <= 3 && shareOf(lines, isBold) > 0.8;
    if (HEADING_TAG.test(tag) || maxSize >= HEADING_MIN_SIZE || isShortAndBold) {
        return { type: 'text', subtype: 'heading', text, headingLevel: headingLevel(tag, maxSize) };
    }
    return { type: 'text', subtype: 'paragraph', text };
}

function toTextBlock(node: MupdfNode, tag: string): Positioned<TextContent>[] {
    const textNodes = collectTextNodes(node);
    const lines = textNodes.flatMap((textNode) => textNode.lines).filter((line) => line.text.trim());
    if (lines.length === 0) return [];
    // Structure nodes carry no bbox of their own
    return [{ content: classifyLines(lines, tag), bbox: unionBBox(textNodes.map((textNode) => textNode.bbox)) }];
}

/**
 * Turns one page node into text blocks, in MuPDF's order. Headings, paragraphs and list items
 * each become a single block; any other container is searched so that no text is dropped.
 */
export function toTextBlocks(node: MupdfNode): Positioned<TextContent>[] {
    if (node.type === 'image') return [];
    if (node.type === 'text') return toTextBlock(node, '');

    const tag = node.std ?? '';
    if (HEADING_TAG.test(tag) || tag === 'P' || tag === 'LI') return toTextBlock(node, tag);
    return (node.contents ?? []).flatMap(toTextBlocks);
}
