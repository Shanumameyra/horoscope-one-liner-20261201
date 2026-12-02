// Funniest One-Line Programmer Horoscope — make.fun entry
// Writes a single original one-line horoscope to /output/entry.txt.
// Deterministic, offline, no dependencies. Safe on a read-only mount:
// it reads nothing from disk and only writes to the harness output dir.

import { mkdirSync, writeFileSync } from "node:fs";

const HOROSCOPE =
  "Your stars say today is perfect for shipping: the code is ready, the tests are green, and your manager has just booked a live demo for noon.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate check, mirroring the kit: 1–159 characters, not only whitespace.
// The line is a constant, so this can only fail if the text is edited
// into an invalid shape — in which case failing loudly beats shipping
// a silent invalid entry.
const chars = [...HOROSCOPE].length;
if (chars < 1 || chars > 159 || HOROSCOPE.trim().length === 0) {
  throw new Error(`horoscope must be 1-159 chars, got ${chars}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, HOROSCOPE, "utf8");
