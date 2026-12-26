// One-line review of my own 2026, written to the entry file the judge reads.
// Node 22 standard library only; deterministic, no input, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Tightened after the first test run: dropped the padding ("out of five",
// "finally", "promptly") and moved "four years" to the end, so the demotion
// lands as the punchline in one breath.
const REVIEW =
  "Two stars: 2026 gave me my informatics degree, then demoted me to unpaid manager of an AI that does the job I studied four years for.";

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`review must be 1-200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("review must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("review must not start or end with whitespace");
  }
}

function main(): void {
  checkLine(REVIEW);
  // The grader runs this with no arguments, so the default is the real
  // destination; an explicit path argument only helps local testing.
  const target = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, REVIEW, "utf8");
}

main();
