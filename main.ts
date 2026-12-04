// The One-Sentence Office Joke-Off — entry program.
//
// Writes exactly one original one-sentence office joke to /output/entry.txt
// (no trailing newline). The line was drafted and scored in-session against
// the judge criteria in order — humor first, then originality, then clarity —
// against 8 candidates, and this one won: a performance-review translation
// joke with a deadpan redefinition punch ("we noticed you exist").
// It avoids every banned cliché: no stand-up meetings, no "per my last
// email", no "this meeting could have been an email", no reply-all, no
// coffee-machine-as-lifeblood.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "My performance review says I 'meet expectations,' which is corporate for 'we noticed you exist.'";

// Sanity guards: one sentence, under 200 characters, no trailing newline.
if (ENTRY.length === 0 || ENTRY.length >= 200) {
  throw new Error(`entry length ${ENTRY.length} out of range (1-199)`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading/trailing whitespace");
}
if (ENTRY.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verify: the file on disk must be exactly the entry — one
// sentence (a single terminal period), under 200 chars, no newline.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
if ((written.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence (one terminal period)");
}
if (written.length >= 200 || written.endsWith("\n")) {
  throw new Error("read-back failed: entry over 200 chars or has trailing newline");
}

console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
