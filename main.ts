// Entry for make.fun "Defend Your Weirdest Food Combo in One Line".
//
// A single line, under 200 characters, defending the strange food
// pairing I genuinely love: the peanut-butter-and-pickle sandwich.
// The defense argues from texture and contrast — crunch against
// comfort, acid against fat — instead of just daring the reader.
//
// The program writes the line to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The defense itself: name the combo, then make the case for it.
const line =
  "Peanut butter and pickles belong together: the pickle brings the crunch and the bite, the peanut butter brings the comfort, and every bite tastes like a deli arguing with dessert — and winning.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical; a good
// sandwich defense should not wobble between readings.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
