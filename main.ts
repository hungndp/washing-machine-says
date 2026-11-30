import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest thing a washing machine would say — one line, first person.
// Wounded about the lint filter, then smug: the machine has been saving the
// lint, and one day it will knit a better owner. Twist word last: "owner".
const TEXT =
  "You never clean my lint filter. Fine, I've been saving it. One day I'll knit a better owner.";

// Kit gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Single line, no trailing newline.
const MAX_CHARS = 280;

if (TEXT.length < 1 || TEXT.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${TEXT.length}`);
}
if (!TEXT.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("entry must be a single line");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // uid-65534-safe: mkdir the dir, clear only its CONTENTS, never the dir
  // itself (the grader runs on a read-only filesystem).
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();
