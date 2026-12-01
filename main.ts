// Pitch a Game in One Line — entry program.
//
// Writes exactly one pitch line (106 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no environment, no clock.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "SWITCHBOARD: patch callers into the lives they almost lived — every call you connect costs you one memory.";

mkdirSync("/output", { recursive: true });

// Gate check: the entry must be UTF-8 text of 1 to 140 characters,
// not only whitespace. Refuse to write an invalid line rather than
// silently shipping one that scores 0.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters; gate needs 1-140`);
}

writeFileSync("/output/entry.txt", LINE, "utf8");
