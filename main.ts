// Drop It Like It's Prod. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Yes, I dropped prod. In my defense, staging looked identical, I was 100% confident, and I am still 100% confident, just about different things now.";

// The gate: UTF-8 text of 1 to 280 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 280 || line.trim() === "") {
  throw new Error(`entry must be 1-280 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
