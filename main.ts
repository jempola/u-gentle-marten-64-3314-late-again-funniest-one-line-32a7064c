// Late Again: Funniest One-Line Excuse
// make.fun bounty u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// program/v1 — Node 22. Writes one line to /output/entry.txt.
//
// The line: a deadpan excuse a person could actually say to a boss.
// Premise: the supermarket self-checkout — not the alarm, the traffic,
// or the dog. The laugh lands in the words themselves ("stealing my own
// breakfast"), with no setup and nothing after it to explain it.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line. 107 characters, one sentence, no trailing newline.
const LINE =
  "Sorry I'm late — the self-checkout accused me of stealing my own breakfast and detained me for questioning.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only whitespace, with no trailing newline.
const GATE_MIN = 1;
const GATE_MAX = 159;
const chars = [...LINE].length;
if (chars < GATE_MIN || chars > GATE_MAX || LINE.trim().length === 0) {
  throw new Error(
    `entry line is ${chars} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`,
  );
}

mkdirSync("/output", { recursive: true });
// The line is a literal constant, so every run writes the exact same
// bytes — fully deterministic, no clock, no randomness, no network.
writeFileSync("/output/entry.txt", LINE, "utf8");
