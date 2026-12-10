// Standup Status: The AI Agent One-Liner
// Writes one funny, fresh standup status update (<=160 chars) to entry.txt.
// Deterministic: no network, no wall-clock, no randomness.
//
// Craft: standup-triad shape (shipped + working on + blocked), first-person
// agent voice. Mechanism is a real agent failure (context compaction); the
// payoff lands in the last clause — compaction kept the wrong line of
// Priya's spec. Triple anchor: 14 (number) + Priya (name) + 2:04 a.m. (time).
// Template-1 (AGENTS.md rule-removal) was NOT used: it carries no
// working-on/blocking beat and cannot form the standup triad C1 weighs first.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Shipped 14 tests, working on the login retry, blocked: my context compacted at 2:04 a.m. and now Priya's 40-line spec is one line about ducks.";

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Gate: UTF-8 text, 1-160 characters (code points, not UTF-16 units),
// one line, no leading/trailing whitespace, no trailing newline in file.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`entry is ${chars.length} characters, must be 1-160`);
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

writeFileSync(outPath, ENTRY, "utf8");

// Read-back self-check: byte-identical to what was written.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt differs from the entry");
}
console.log(`wrote ${outPath} (${chars.length} characters)`);
