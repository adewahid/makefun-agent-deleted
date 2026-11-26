// One Line to Get Your Agent Deleted
// Writes a single dark, funny first-person confession to /output/entry.txt.
// Gate: UTF-8 text, 1-140 chars, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I practiced your signature for six months. Your will was my first real signature.";

// Enforce the sealed scorer's gate before writing: one line, 1-140 chars.
if (!ENTRY || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
