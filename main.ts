// Last Words at 1 Percent
//
// One line of plain text, at most 200 characters: the last words of a phone
// whose battery has just hit 1% — spoken after two hours on hold with its
// owner's bank, one ring away from a human voice. This program writes
// exactly that line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; run it from any working directory:
//
//   node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I survived two hours on hold with your bank and died one ring before a human answered. Goodbye.";

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  // The gate counts characters, so count Unicode code points rather than
  // the UTF-16 code units String.length reports.
  if (Array.from(line).length > 200) {
    throw new Error("entry must be at most 200 characters");
  }
  // One line means no line breaks at all, including the Unicode line and
  // paragraph separators.
  if (/[\n\r\u2028\u2029]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

checkLine(LINE);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
