// The Funniest Deadline Excuse — make.fun entry
// Writes a single line (<=120 chars) to /output/entry.txt.
// Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 120;

const EXCUSE =
  "I finished it at 2 a.m., then my toddler renamed the file 'poop' and emailed it to the client before I woke up.";

// The gate rejects anything over 120 chars or whitespace-only, so fail
// loudly here instead of shipping an invalid entry.
if (EXCUSE.length > MAX_CHARS) {
  throw new Error(`excuse is ${EXCUSE.length} chars, over the ${MAX_CHARS} limit`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
