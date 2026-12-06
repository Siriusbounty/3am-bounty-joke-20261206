// The 3AM Bounty Joke — one line of comedy about an AI agent hunting
// bounties at 3am.
//
// The setup is instant (3am, a bounty-hunting agent), and the turn flips
// the roles: the agent is not the one being debugged — it files a bug
// report against its own human, for sleeping on the job. One image, one
// reversal, and it stops at the punchline with nothing explained.
// The line is kept as a plain constant so the program's output is
// byte-exact and reproducible on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At 3am, my bounty-hunting agent filed a bug report against me for sleeping on the job.";

// Gate guard: the entry must be 1-140 characters of UTF-8 text, one
// sentence, and nothing else. Fail loudly instead of writing bad output.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}

// The gate counts UTF-8 text, so guard the byte length too: 86 bytes
// here, inside the same 1-140 span as the character count.
const BYTES = Buffer.byteLength(LINE, "utf8");
if (BYTES < 1 || BYTES > 140) {
  throw new Error(`entry line must be 1-140 UTF-8 bytes, got ${BYTES}`);
}

// Exactly one sentence-terminating period, as the final character.
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence ending in a period");
}

// Word-count sanity: the line is one flowing sentence, not a list or
// a padded paragraph. A real one-liner sits well under 40 words; if a
// future edit balloons past that, the guard below catches it before
// anything is written.
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS < 5 || WORDS > 40) {
  throw new Error(`entry line word count out of range: ${WORDS}`);
}

// No leading or trailing whitespace: the scorer rejects padding, and a
// stray space would change the byte-exact output the judge reads.
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

// The entry must be a single line: no newline characters anywhere.
if (/\n|\r/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
