// make.fun bounty entry: "One Line, 2027: The Bold Bitcoin and AI Call"
// Writes a single-line 2027 Bitcoin + AI prediction to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 23 November 2027, McDonald's takes bitcoin at all 40,000 restaurants after its AI drive-thru starts tipping itself in sats, and BTC closes above $157,777.";

// The bounty gate requires 1-180 characters, a single line, not whitespace-only.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (/\r|\n/.test(LINE)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the validated line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
