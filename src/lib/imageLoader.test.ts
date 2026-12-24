import { describe, expect, it } from "vitest";
import { buildImageUrl } from "./imageLoader";

describe("buildImageUrl", () => {
  it("uses Netlify Image CDN with an encoded source", () => {
    expect(buildImageUrl({ src: "/images/my photo.png", width: 640, quality: 90 }, true)).toBe(
      "/.netlify/images?url=%2Fimages%2Fmy%20photo.png&w=640&q=90",
    );
  });

  it("falls back to the default quality", () => {
    expect(buildImageUrl({ src: "/a.png", width: 100 }, true)).toBe("/.netlify/images?url=%2Fa.png&w=100&q=75");
  });

  it("serves the original file without the CDN", () => {
    expect(buildImageUrl({ src: "/a.png", width: 100 }, false)).toBe("/a.png?w=100");
  });
});
