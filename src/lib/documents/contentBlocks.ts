export interface TextContent {
    type: 'text';
    subtype: 'paragraph' | 'heading' | 'code';
    text: string;
    headingLevel?: 1 | 2 | 3;
}

export interface ImageContent {
    type: 'image';
    src: string;
}

interface BlockLocation {
    pageNum: number;
    id: string;
}

export type TextContentBlock = TextContent & BlockLocation;
export type ImageContentBlock = ImageContent & BlockLocation;
export type ContentBlock = TextContentBlock | ImageContentBlock;

export interface ExtractedDocument {
    blocks: ContentBlock[];
    numPages: number;
}
