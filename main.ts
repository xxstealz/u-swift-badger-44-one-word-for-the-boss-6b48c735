// One Word for the Boss — writes the entry word to /output/entry.txt.
// The word: "Omnipresent" — the boss is everywhere: in every meeting, in
// every chat thread, behind your desk, always somehow already knowing.
import { writeFileSync, mkdirSync } from "node:fs";

const WORD = "Omnipresent";

// Gate: entry.txt must be UTF-8 text of 1 to 30 characters, a single word,
// not only white space. Validate before writing so a bad word can never ship.
if (WORD.length < 1 || WORD.length > 30) {
  throw new Error(`word must be 1-30 characters, got ${WORD.length}`);
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be a single word with no spaces");
}
if (!WORD.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
console.log(`wrote ${WORD.length} chars to ${outDir}/entry.txt`);
