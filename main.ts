// The Headline From Crypto's Last Day — make.fun entry.
// The joke is the headline itself: crypto has "died" dozens of times
// and the holders never show up to the funeral — dark humor in real
// newspaper headline voice, one line, no explanation.
// Revision (review pass): re-checked the 200-char gate locally — 72 chars,
// entry text unchanged.
// Writes one original headline to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `CRYPTO DIES FOR 47TH TIME; HODLERS SKIP FUNERAL, SAY 'WE'RE STILL EARLY'`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 200-char gate.
