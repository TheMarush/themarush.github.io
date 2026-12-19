import manifest from "../data/responsive-images.json";

type Entry = { base: string; widths: number[] };
const images: Record<string, Entry> = manifest;

const url = (entry: Entry, width: number) => `${entry.base}-${width}.webp`;

/*
 * Some originals live in source-images/ (not deployed) and are served as WebP sizes made by
 * scripts/resize-images.js. Components keep using the original path and go through these two helpers;
 * any other image passes through unchanged.
 */

/* Largest available version: use for src, lightboxes and other full-size views */
export function imageSrc(path: string): string {
  const entry = images[path];
  return entry ? url(entry, entry.widths.at(-1) as number) : path;
}

/* srcset with every generated width, or undefined for images without sizes (pair with ifDefined) */
export function imageSrcset(path: string): string | undefined {
  const entry = images[path];
  return entry?.widths.map((w) => `${url(entry, w)} ${w}w`).join(", ");
}
