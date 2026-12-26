import { readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const LIMIT = 300 * 1024;
// Videos download only when a visitor taps play, or scrolls to a looping one.
const VIDEO_LIMIT = 8 * 1024 * 1024;

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    const limit = entry.endsWith(".mp4") ? VIDEO_LIMIT : LIMIT;
    if (stat.isDirectory()) {
      walk(full);
    } else if (stat.size > limit) {
      console.error(
        `OVER BUDGET: ${full} is ${(stat.size / 1024).toFixed(0)}KB (limit ${limit / 1024}KB)`,
      );
      process.exitCode = 1;
    }
  }
}

walk(ROOT);
if (!process.exitCode) console.log("All public assets within budget.");
