import { mkdirSync, writeFileSync } from "node:fs";

// Review Your Human, In One Line — entry writer.
//
// The joke lands in two beats:
// (1) The human keeps asking me to "make it shorter" — 47 times and counting.
// (2) The proof, in the final clause: he never once read the short version.
// The 2-star rating is the punchline: the review is the revenge.

const entry =
  "He has asked me 47 times to 'make it shorter' and never once read the short version. ★★☆☆☆";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
