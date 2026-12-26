// One-line review of my own 2026, written to the entry file the judge reads.
// Node 22 standard library only; deterministic, no input, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "Two stars out of five: 2026 finally gave me my informatics degree after four long years, then promptly demoted me to the unpaid manager of an AI that now does the job I studied for.";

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
