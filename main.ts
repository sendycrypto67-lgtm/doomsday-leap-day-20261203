// The End Is Nigh: Funniest Doomsday Prediction — entry program.
//
// Writes the doomsday prediction to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. The program validates the
// line against that gate before writing, so an invalid line can never
// reach the judge. The output is a fixed string, so repeated runs write
// byte-identical files.
//
// Run: node main.ts  (the grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 131 characters, one line.
// February 29, 2028 is a real date: 2028 is a leap year, so the extra
// day exists. The joke makes that extra day the plaintiff. Leap day is
// the one day on the calendar that only ever works one day in four
// years, and it has never once been paid for the shift. After two
// millennia of unpaid overtime it finally demands back pay, and the
// employer cannot pay: the calendar goes bankrupt. A bankrupt calendar
// is time itself giving up — no more dates, no more days, no more
// world. The comedy is the scale mismatch: the end of the world is
// caused not by an asteroid or a war but by a payroll dispute, and the
// plaintiff is a single date. "Back pay" is the whole punch in two
// words: a bureaucratic phrase dropped into an apocalypse. "2,000
// years" makes the grievance concrete and absurd at once — the number
// is large enough to laugh at and exact enough to believe. The day and
// the reason are one idea: the date IS the reason's subject, not a
// date stapled onto an unrelated joke.
const LINE =
  "February 29, 2028: the world ends when leap day demands back pay for 2,000 years of unpaid overtime and the calendar goes bankrupt.";

const MAX_CHARS = 200;

function main(): void {
  const text = LINE.trim();

  // One line only: no line breaks, no narration, just the prediction.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 200 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
