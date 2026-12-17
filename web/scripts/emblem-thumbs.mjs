// Writes small copies of every emblem (public/emblems/<slug>.webp) to public/emblems/thumb/<slug>.webp
// for the home mosaic, which shows all of them at once at about 170px wide.
// Uses sharp, which Next.js already installs for image work. Run after scripts/render-emblems.mjs.
import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const webRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(webRoot, "public", "emblems");
const thumbDir = path.join(sourceDir, "thumb");
mkdirSync(thumbDir, { recursive: true });

const files = readdirSync(sourceDir).filter((name) => name.endsWith(".webp"));
for (const name of files) {
  await sharp(path.join(sourceDir, name)).resize(384, 240).webp({ quality: 78 }).toFile(path.join(thumbDir, name));
}
console.log(`emblem-thumbs: ${files.length} thumbnails in public/emblems/thumb`);
