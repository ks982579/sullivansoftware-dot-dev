import { describe, expect, it } from 'vitest';
import { placeImages, type Positioned } from './placeImages';

function at(content: string, x: number, y: number, w: number, h: number): Positioned<string> {
    return { content, bbox: { x, y, w, h } };
}

const LEFT_COLUMN = [at('left 1', 50, 100, 200, 80), at('left 2', 50, 400, 200, 80)];
const RIGHT_COLUMN = [at('right 1', 300, 100, 200, 80), at('right 2', 300, 400, 200, 80)];
const TWO_COLUMNS = [...LEFT_COLUMN, ...RIGHT_COLUMN];

describe('placeImages', () => {
    it('puts an image between the paragraphs around it', () => {
        expect(placeImages(LEFT_COLUMN, [at('image', 60, 200, 100, 150)])).toEqual(['left 1', 'image', 'left 2']);
    });

    it('puts an image before text that starts level with its top', () => {
        expect(placeImages(LEFT_COLUMN, [at('image', 60, 400, 100, 50)])).toEqual(['left 1', 'image', 'left 2']);
    });

    it('keeps column order and places each image within its own column', () => {
        const images = [at('right image', 310, 200, 100, 150), at('left image', 60, 200, 100, 150)];
        expect(placeImages(TWO_COLUMNS, images)).toEqual([
            'left 1', 'left image', 'left 2', 'right 1', 'right image', 'right 2',
        ]);
    });

    it('puts an image below all text at the end', () => {
        expect(placeImages(LEFT_COLUMN, [at('image', 60, 500, 100, 50)])).toEqual(['left 1', 'left 2', 'image']);
    });

    it('puts an image at the foot of the left column before one at the head of the right', () => {
        const images = [at('right head', 310, 50, 100, 40), at('left foot', 60, 500, 100, 50)];
        expect(placeImages(TWO_COLUMNS, images)).toEqual([
            'left 1', 'left 2', 'left foot', 'right head', 'right 1', 'right 2',
        ]);
    });

    it('puts an image that shares no column with text at the end of the page', () => {
        expect(placeImages(LEFT_COLUMN, [at('image', 400, 50, 100, 50)])).toEqual(['left 1', 'left 2', 'image']);
    });

    it('orders the images of a page without text from top to bottom', () => {
        expect(placeImages([], [at('lower', 0, 300, 10, 10), at('upper', 0, 100, 10, 10)])).toEqual(['upper', 'lower']);
    });

    it('orders several images in one gap from top to bottom', () => {
        const images = [at('lower', 60, 300, 100, 50), at('upper', 60, 200, 100, 50)];
        expect(placeImages(LEFT_COLUMN, images)).toEqual(['left 1', 'upper', 'lower', 'left 2']);
    });

    it('returns the text unchanged when there are no images', () => {
        expect(placeImages(LEFT_COLUMN, [])).toEqual(['left 1', 'left 2']);
    });
});
