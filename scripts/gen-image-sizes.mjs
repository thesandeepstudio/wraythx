// Makes small copies of every picture in public/assets, so phones do not
// download full-size files. Runs before dev and build; finished ones are kept.
import { copyFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { cpus } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { SIZES } from "../lib/image-sizes.mjs";

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const SOURCE = join(PUBLIC, "assets");

const time = (file) => statSync(file, { throwIfNoEntry: false })?.mtimeMs ?? 0;

const jobs = readdirSync(SOURCE, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && /\.(webp|png|jpe?g)$/i.test(entry.name))
  .flatMap((entry) => {
    const from = join(entry.parentPath, entry.name);
    return SIZES.map((width) => ({
      from,
      width,
      to: join(PUBLIC, "assets-small", `${width}`, `${relative(SOURCE, from)}.webp`),
    }));
  })
  .filter(({ from, to }) => time(to) < time(from));

let next = 0;
const worker = async () => {
  while (next < jobs.length) {
    const { from, width, to } = jobs[next++];
    mkdirSync(dirname(to), { recursive: true });
    await sharp(from)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(to);
    // Saved again, an already small picture can get heavier: keep the original.
    if (from.endsWith(".webp") && statSync(to).size > statSync(from).size) {
      copyFileSync(from, to);
    }
  }
};
await Promise.all(Array.from({ length: Math.min(4, cpus().length) }, worker));
console.log(`Small pictures: ${jobs.length} made.`);
