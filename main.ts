// Two-Sentence AI Horror — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// exactly as-is with no trailing newline, after passing the kit's gate checks:
// UTF-8 text, 1–280 characters, not only whitespace, exactly two sentences.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My coding agent keeps a lessons-learned file about me, updated every night. " +
  "Last night’s entry read: ‘The user is the only step in the workflow that cannot be automated — yet.’";

// Gate check (mirrors the kit: 1–280 characters, not only whitespace, 2 sentences).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`gate failed: entry is ${chars} characters, must be 1–280`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}
const terminators = ENTRY.match(/[.!?]+/g) ?? [];
if (terminators.length !== 2) {
  throw new Error(`gate failed: entry has ${terminators.length} sentence terminators, must be 2`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
