// rude-to-overtake — make.fun entry: "The Funniest One-Line Excuse for Being Late"
//
// Writes exactly one line of text to /output/entry.txt. Fully deterministic:
// no randomness, no clock, no network, no unordered iteration — two runs
// always produce the same bytes. No trailing newline: the file holds exactly
// the 94-character line, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I got stuck behind a funeral procession for a man I didn't know, and it felt rude to overtake.";

// Gate check, same limits as the sealed scorer: 1–120 characters, one line.
if (EXCUSE.length < 1 || EXCUSE.length > 120 || EXCUSE.includes("\n")) {
  throw new Error(`excuse fails the gate: ${EXCUSE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
