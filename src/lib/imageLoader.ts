import type { ImageLoaderProps } from "next/image";

const DEFAULT_QUALITY = 75;

export function buildImageUrl({ src, width, quality }: ImageLoaderProps, useImageCdn: boolean): string {
  // Netlify Image CDN only exists on Netlify, so local development serves the original file
  if (!useImageCdn) return `${src}?w=${width}`;

  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=${quality ?? DEFAULT_QUALITY}`;
}

/** Loader for next/image. Its built-in optimizer fails on Git LFS images, as it reads the pointer file. */
export default function imageLoader(props: ImageLoaderProps): string {
  return buildImageUrl(props, process.env.NODE_ENV === "production");
}
