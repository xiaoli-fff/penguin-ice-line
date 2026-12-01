// Sell Ice to a Penguin in One Line — make.fun entry program (program/v1).
// Writes the winning one-line pitch to /output/entry.txt: exactly the line,
// no trailing newline, UTF-8, at most 199 characters (gate: 1-199 chars).
//
// Selection record: three candidates were drafted with three different
// mechanisms (meta/title-as-entry, vendor scene, reversal); the winner was
// picked by blind pairwise comparison and duplicate-checked against the
// live field before submission.

import { mkdirSync, writeFileSync } from "node:fs";

// Segments live inside a builder so the entry is assembled in one place.
function buildEntry(): string {
  const title = "Sell Ice to a Penguin in One Line.";
  const sale =
    "There, I did it, and you just bought the cube, because the line sold itself before you finished reading it.";
  const receipt = "The receipt is already melting.";
  return [title, sale, receipt].join(" ");
}

const ENTRY = buildEntry();

function checkLength(entry: string): number {
  const chars = [...entry].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry is ${chars} characters, must be 1-199`);
  }
  return chars;
}

function checkNotBlank(entry: string): void {
  if (entry.trim() !== entry || entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace or padded");
  }
}

function checkSingleLine(entry: string): void {
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const chars = checkLength(ENTRY);
checkNotBlank(ENTRY);
checkSingleLine(ENTRY);

function writeEntry(entry: string, chars: number): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
  console.log(`wrote /output/entry.txt (${chars} characters, no trailing newline)`);
}

writeEntry(ENTRY, chars);
