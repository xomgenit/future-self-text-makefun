// Texts From Your Future Self — one-line entry for the make.fun bounty.
// The program simply emits the entry text into the output directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText =
  "Hey, it's you from 2031. The password is still 'Password123' and yes, the knee thing is from that one time you 'just quickly' moved the couch alone.";

function emitEntry(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, entryText, "utf8");
  return;
}

// Self-check: read the file back and confirm it is exactly the entry text
// (no trailing newline) and inside the 1–200 character gate.
function verifyEntry(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  const written = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (written !== entryText) {
    throw new Error("entry.txt does not match the intended entry text");
  }
  const count = [...written].length;
  if (count < 1 || count > 200) {
    throw new Error(`entry length ${count} is outside the 1-200 gate`);
  }
  console.log(`entry.txt verified: ${count} characters, exact match`);
}

emitEntry();
verifyEntry();
