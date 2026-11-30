// The Funniest Deadline Excuse — make.fun entry (program/v1).
// The entry is the line itself: one excuse, at most 120 characters,
// for missing a deadline. This program writes that line, exactly as-is,
// to /output/entry.txt for the gate scorer and the judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "My laptop updated itself at 11:58, restarted, and opened seventeen tabs of a cake recipe instead of the report.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// The gate scorer only accepts UTF-8 text of 1 to 120 characters, not
// only white space — refuse to write anything that would fail the gate.
const length = [...EXCUSE].length;
if (length < 1 || length > 120 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse must be 1-120 characters, got ${length}`);
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, EXCUSE, "utf8");
