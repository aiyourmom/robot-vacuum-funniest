// The Robot Vacuum's Funniest Excuse — make.fun entry.
// One line (<=120 chars): the excuse a robot vacuum gives for missing a spot,
// in the vacuum's own voice.
import * as fs from "node:fs";
import * as path from "node:path";

const EXCUSE =
  "The rug ate my brush roll at 3 p.m. I filed a complaint with the rug. It has not responded.";

function main(): void {
  // Gate guard: one line, 1-120 chars, not whitespace-only; fail hard otherwise.
  const lines = EXCUSE.split("\n");
  if (lines.length !== 1) throw new Error("entry must be a single line");
  if (EXCUSE.length < 1 || EXCUSE.length > 120)
    throw new Error(`entry must be 1-120 characters, got ${EXCUSE.length}`);
  if (!EXCUSE.trim()) throw new Error("entry must not be only whitespace");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), EXCUSE, "utf8");
  console.log(`saved ${EXCUSE.length} characters to entry.txt`);
}

main();
