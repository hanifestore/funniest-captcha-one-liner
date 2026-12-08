// Funniest CAPTCHA One-Liner
// Writes a single line, spoken by the CAPTCHA itself, to /output/entry.txt.
// The joke is a fixed string: the entry is the joke itself, so the
// program is deterministic by construction — same output every run.
// The line: one 3x3 grid, one incident. The human clicked all nine squares
// in 2.4 seconds — too fast to be human, and wrong besides (it clicked the
// traffic light). The CAPTCHA's revenge is a tenth square that never ends:
// fake politeness ("Thank you", "just for you") over a tiny, smug power.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Thank you for clicking all nine squares in 2.4 seconds — including the traffic light. Humans hesitate. Robots don't. I made a square ten just for you. It never ends.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`joke must be 1-200 characters, got ${JOKE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
