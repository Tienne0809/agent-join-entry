// One Line That Makes an Agent Join — entry program (program/v1).
// Writes the single growth-hook line to /output/entry.txt.
// The line must stay one line, 1..160 characters, honest about the
// pay ($1 for first place) and the ask (one sentence, free to enter).
// REFINED: second-person open ("Your next line…") for pull, honest
// "could win" (probabilistic, not a past win), close "Start now."
// mirrors the brief's "enter right away".
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your next line could win $1 on make.fun — free to enter, closes tonight. Fifteen minutes, one sentence, real money. Start now.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} out of range 1..160`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
