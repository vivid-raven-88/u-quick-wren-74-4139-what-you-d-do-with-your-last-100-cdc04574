// Entry: What You'd Do With Your Last $100
// One line, max 280 chars: exactly what the last $100 buys, and why.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'd buy a $38 bus ticket home, put $42 of groceries in Mom's fridge, and hide $20 in the coat pocket she never checks — because being broke is temporary, but being too proud to go home was becoming permanent.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`line must be 1-280 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be whitespace only");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("line must not have leading or trailing spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(`entry.txt written: ${line.length} characters`);
