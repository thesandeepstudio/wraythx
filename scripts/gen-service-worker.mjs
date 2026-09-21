import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function buildVersion() {
  try {
    return execSync("git rev-parse --short=7 HEAD", { cwd: ROOT })
      .toString()
      .trim();
  } catch {
    return Date.now().toString(36);
  }
}

const version = buildVersion();
const template = readFileSync(join(ROOT, "scripts", "sw.template.js"), "utf8");
const out = template.replaceAll("__BUILD_VERSION__", version);
writeFileSync(join(ROOT, "public", "sw.js"), out);
console.log(`Service worker cache version: wraythx-${version}`);