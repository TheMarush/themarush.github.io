/*
 * Build responsive WebP sizes from originals kept in source-images/ (that folder is not deployed).
 * Run `npm run images` after adding or replacing an original listed below, and commit the output.
 * Writes the sizes to public/ and a manifest that src/utils/images.ts reads, so components can keep
 * referring to images by their original path.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";

const WIDTHS = [640, 1280, 1920];
const images = [
  "ijf26/intro.jpeg",
  "pj-feminism/kisk-forum.webp",
  "ai-gallery/grok-image.jpg",
  "cybersecurity/roadshow-banner.jpg",
  "cybersecurity/roadshow-group.jpg",
  "cybersecurity/roadshow-portraits.jpg",
  "cybersecurity/usti-workshop.jpg",
  "cybersecurity/holasecka-workshop.jpg",
  "certificates/elements-of-ai.png",
  "certificates/ethics-of-ai.png",
  /* The pop-up pictures behind the racoon (src/components/mm-racoon.ts) */
  "racoons/three-racoons.jpg",
  "racoons/stickers.jpg",
  "racoons/love.jpg",
  "racoons/trash-day.jpg",
  "racoons/trash-can.jpg",
  "racoons/business.jpg",
  "racoons/crime-brulee.jpg",
  "racoons/annoying.jpg",
  "racoons/peak-performance.jpg",
  "racoons/boop.jpg",
  "racoons/kind.jpg",
  "racoons/transparency.jpg",
  "racoons/lone-ranger.jpg",
  "racoons/no-clue.jpg",
  "racoons/birthstone.jpg",
  "racoons/hang-in-there.jpg",
];

const manifest = {};
for (const file of images) {
  const src = join("source-images", file);
  const { width } = await sharp(src).metadata();
  const base = file.replace(/\.[^.]+$/, "");
  mkdirSync(dirname(join("public", base)), { recursive: true });
  /* Standard widths clearly below the original, plus the original width itself (capped at the largest) */
  const sizes = [...new Set([...WIDTHS.filter((w) => w < width * 0.85), Math.min(width, WIDTHS.at(-1))])];
  for (const w of sizes) {
    const out = join("public", `${base}-${w}.webp`);
    const info = await sharp(src).rotate().resize({ width: w }).webp({ quality: 78 }).toFile(out);
    console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }
  manifest[`/${file}`] = { base: `/${base}`, widths: sizes };
}

writeFileSync("src/data/responsive-images.json", `${JSON.stringify(manifest, null, 2)}\n`);
console.log("wrote src/data/responsive-images.json");
