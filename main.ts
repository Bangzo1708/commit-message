// The Monday Morning Commit Message — entrypoint (Node 22).
//
// Writes one single-sentence git commit message to /output/entry.txt.
// The line is fixed text: no randomness, no clock, no network, no input
// files, so every run produces byte-identical output.
//
// The line: a Monday 9am outage blamed on Friday's "harmless" deploy,
// which spent the whole weekend quietly deleting user data. It reads as a
// real commit message (fix: + cause), lands the joke in one glance, and
// the scare quotes around 'harmless' carry the self-inflicted punch.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "fix: production died at 9am because Friday's 'harmless' deploy spent the weekend quietly deleting user data";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate: the entry must be 1-200 characters, a single sentence, and not
  // only whitespace. Fail loudly instead of shipping an invalid entry.
  const length = [...ENTRY].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry length ${length} is outside the 1-200 gate`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  // Single sentence: no sentence-ending punctuation mid-text, and the
  // text must not end with a stray newline or extra sentence.
  const body = ENTRY.trim();
  if (/[.!?]\s+\S/.test(body)) {
    throw new Error("entry must be a single sentence");
  }
  if (body !== ENTRY) {
    throw new Error("entry must not have leading or trailing whitespace");
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
}

main();
