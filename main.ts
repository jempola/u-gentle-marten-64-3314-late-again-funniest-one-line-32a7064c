// Late Again: Funniest One-Line Excuse
// make.fun bounty u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// program/v1 — Node 22. Writes one line to /output/entry.txt.
//
// The line: a deadpan excuse a person could actually say to a boss.
// Premise: the supermarket self-checkout — not the alarm, the traffic,
// or the dog. The laugh lands in the words themselves ("stealing my own
// breakfast"), with no setup and nothing after it to explain it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — the self-checkout accused me of stealing my own breakfast and detained me for questioning.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only whitespace, with no trailing newline.
const chars = [...LINE].length;
if (chars < 1 || chars > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, outside the 1-159 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
