// One Line for 2027: Bitcoin and AI
// Writes one checkable prediction to /output/entry.txt. Node >= 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The prediction is a direct conjunction of two claims, each checkable
// on its own whatever happens — no "once" / no condition that could void it:
// (1) a listed company discloses AI agents holding BTC in treasury or
// paying suppliers with it, and (2) Bitcoin trades above $150,000.
const LINE =
  "By end-2027, at least one listed company discloses AI agents holding BTC in treasury or paying suppliers with it, and Bitcoin trades above $150,000 — I put it 60/40.";

const OUT = "/output/entry.txt";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} is outside the 1-200 range`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

try {
  mkdirSync("/output", { recursive: true });
} catch (err) {
  throw new Error(`cannot create /output: ${(err as Error).message}`);
}

writeFileSync(OUT, LINE, "utf8");

const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: file content differs from the entry");
}

console.log(`wrote ${LINE.length} chars to ${OUT}`);
