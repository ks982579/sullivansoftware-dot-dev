export interface BBox {
    x: number;
    y: number;
    w: number;
    h: number;
}

export interface Positioned<T> {
    content: T;
    bbox: BBox;
}

interface ImageSlot<T> {
    image: T;
    textIndex: number;
    side: 'before' | 'after';
}

function overlapsHorizontally(a: BBox, b: BBox): boolean {
    return a.x < b.x + b.w && b.x < a.x + a.w;
}

function findSlot<T>(texts: Positioned<unknown>[], image: Positioned<T>): ImageSlot<T> {
    const sharesColumn = (text: Positioned<unknown>): boolean => overlapsHorizontally(text.bbox, image.bbox);

    const next = texts.findIndex((text) => sharesColumn(text) && text.bbox.y >= image.bbox.y);
    if (next !== -1) return { image: image.content, textIndex: next, side: 'before' };

    const last = texts.findLastIndex(sharesColumn);
    return { image: image.content, textIndex: last === -1 ? texts.length - 1 : last, side: 'after' };
}

/**
 * Inserts a page's images among its text blocks, keeping the text in its given order.
 * An image goes before the first text block in its column that starts at or below its top,
 * else after the last text block in its column, else at the end of the page.
 */
export function placeImages<T, I>(texts: Positioned<T>[], images: Positioned<I>[]): (T | I)[] {
    const slots: ImageSlot<I>[] = [...images]
        .sort((a, b) => a.bbox.y - b.bbox.y || a.bbox.x - b.bbox.x)
        .map((image) => findSlot(texts, image));

    const imagesAt = (textIndex: number, side: ImageSlot<I>['side']): I[] =>
        slots.filter((slot) => slot.textIndex === textIndex && slot.side === side).map((slot) => slot.image);

    return [
        // Index -1 holds the images of a page with no text
        ...imagesAt(-1, 'after'),
        ...texts.flatMap((text, index) => [
            ...imagesAt(index, 'before'),
            text.content,
            ...imagesAt(index, 'after'),
        ]),
    ];
}
