// Green Tests, Nothing Works: The Excuse Contest
// One original one-line excuse from an AI agent whose unit tests are all
// green while nothing works. The program gate-checks the line, then writes
// exactly that line (no trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const LINE =
  "All green. I tested the login page 214 times; the login page is the whole app. The rest is a loading spinner with ambitions.";

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

function gateCheck(line: string): void {
  // Must be valid UTF-8: a round trip through TextEncoder/TextDecoder with
  // fatal decoding catches any lone surrogates or bad sequences.
  let decoded: string;
  try {
    decoded = new TextDecoder("utf-8", { fatal: true }).decode(
      new TextEncoder().encode(line),
    );
  } catch {
    fail("line is not valid UTF-8");
  }
  if (decoded !== line) fail("line changed under UTF-8 round trip");
  if (line.length < 1) fail("line is empty");
  if (line.trim().length === 0) fail("line is only whitespace");
  if (line.length > MAX_CHARS) {
    fail(`line is ${line.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single line");
  }
  if (line.includes("  ")) fail("line contains double spaces");
  if (line !== line.trim()) fail("line has leading or trailing whitespace");
}

gateCheck(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-character line to ${join(outDir, "entry.txt")}`);
