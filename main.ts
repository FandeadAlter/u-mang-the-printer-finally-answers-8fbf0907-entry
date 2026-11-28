// The Printer Finally Answers — entry program.
//
// Reads the single entry line from entry.txt (shipped in this repository),
// writes it to /output/entry.txt for the judge, and prints it to stdout.
// Runs on Node 22.18+ (the grader runs Node 22.23.4), stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

// The output directory is /output in the grading sandbox; a local run can
// point it elsewhere with MAKEFUN_OUTPUT_DIR for verification.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

const line = readFileSync(entryPath, "utf8").trim();

// The competition takes exactly one line of 1 to 240 characters. A file
// that hides a second line (or a stray carriage return) would write a
// multi-line artifact the judge never asked for, so fail loudly instead
// of silently copying it through.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line, got multiple lines");
}

if (line.length < 1 || line.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${line.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(line);
