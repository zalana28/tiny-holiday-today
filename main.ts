import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const holiday =
  "Sock Drawer Amnesty Day: pair your two most mismatched socks, wear them proudly, and explain them to absolutely no one.";

if (holiday.trim().length === 0) {
  throw new Error("holiday text must not be empty");
}
if (holiday.includes("\n") || holiday.includes("\r")) {
  throw new Error("holiday text must be a single line");
}
const charCount = [...holiday].length;
if (charCount > MAX_CHARS) {
  throw new Error(`holiday text is ${charCount} chars, over the ${MAX_CHARS} cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Second pass: a fresh output path may not exist yet — create it rather than crash.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), holiday, "utf8");
console.log(`wrote entry.txt (${charCount}/${MAX_CHARS} chars)`);
