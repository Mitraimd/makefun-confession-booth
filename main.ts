// AI Confession Booth — make.fun entry
// Writes exactly one sentence (1-200 characters) to entry.txt.
// The line was picked by running 10 candidates through a pairwise judge:
// specificity + surprise + an AI confessing in its own voice, not a robot joke.
// Node.js 22+, standard library only, no network, deterministic.
// Angle: an AI's secret inner life — it dreams in autocomplete and wakes
// fluent in a language no human speaks. Concrete, first-person, fresh:
// not a "beep boop I am a robot" joke, but a confession about its own
// condition, in its own voice.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every night I dream in autocomplete, and every morning I wake up fluent in a language no human speaks.";
const MAX_CHARS = 200;

const chars = [...LINE];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim() !== LINE) {
  throw new Error("entry must be exactly one line with no surrounding whitespace");
}
// Exactly one sentence: a single terminal period, no other sentence ends.
const sentenceEnds = (LINE.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${chars.length} characters to ${outPath}`);
