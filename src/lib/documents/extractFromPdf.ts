import type { Image, Rect, StructuredText } from 'mupdf';
import type { ContentBlock, ExtractedDocument, ImageContent, TextContent } from './contentBlocks';
import { toTextBlocks, type MupdfNode } from './pdfTextBlocks';
import { placeImages, type BBox, type Positioned } from './placeImages';

function uint8ToBase64(data: Uint8Array): string {
    // Chunked because spreading a large image into one call overflows the stack
    const chunkSize = 8192;
    let binary = '';
    for (let i = 0; i < data.length; i += chunkSize) {
        binary += String.fromCharCode(...data.subarray(i, i + chunkSize));
    }
    return btoa(binary);
}

function toBBox([x0, y0, x1, y1]: Rect): BBox {
    // Text bboxes from asJSON() are cut to whole points, so image origins must be too
    return { x: Math.floor(x0), y: Math.floor(y0), w: x1 - x0, h: y1 - y0 };
}

function toPngDataUrl(image: Image): string {
    const pixmap = image.toPixmap();
    const png = pixmap.asPNG();
    pixmap.destroy();
    return `data:image/png;base64,${uint8ToBase64(png)}`;
}

function readImages(page: StructuredText): Positioned<ImageContent>[] {
    const images: Positioned<ImageContent>[] = [];
    // Pixel data is only available from the walker, not from asJSON()
    page.walk({
        onImageBlock(bbox, _transform, image) {
            try {
                images.push({ content: { type: 'image', src: toPngDataUrl(image) }, bbox: toBBox(bbox) });
            } catch {
                // Skip images that fail to render, such as unsupported colour spaces
            }
        },
    });
    return images;
}

function readPage(page: StructuredText): (TextContent | ImageContent)[] {
    const { blocks } = JSON.parse(page.asJSON()) as { blocks?: MupdfNode[] };
    return placeImages((blocks ?? []).flatMap(toTextBlocks), readImages(page));
}

/** Extracts text and images from a PDF in reading order. */
export async function extractFromPdf(buffer: ArrayBuffer): Promise<ExtractedDocument> {
    // Imported here because the WASM is about 15 MB
    const mupdf = await import('mupdf');
    const doc = mupdf.Document.openDocument(buffer, 'application/pdf');
    const numPages = doc.countPages();
    const blocks: ContentBlock[] = [];

    for (let pageIndex = 0; pageIndex < numPages; pageIndex++) {
        const pageNum = pageIndex + 1;
        const page = doc.loadPage(pageIndex).toStructuredText('preserve-images,paragraph-break');
        readPage(page).forEach((content, index) => {
            blocks.push({ ...content, pageNum, id: `b-${pageNum}-${index}` });
        });
        page.destroy();
    }

    return { blocks, numPages };
}
