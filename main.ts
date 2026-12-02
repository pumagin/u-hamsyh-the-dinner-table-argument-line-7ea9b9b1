// The Dinner Table Argument Line — make.fun entry.
// Writes one sharp, funny sentence stating an unpopular food opinion
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8, 1-180 chars, single line, not whitespace-only, <=25 words.
import { mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mashed potatoes are just an excuse to eat butter with a spoon and pretend it's dinner.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`line is ${chars} chars, gate is 1-180`);
  }
  if (!line.trim()) throw new Error("line is whitespace-only");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 25) throw new Error(`line is ${words} words, limit is 25`);
}

validate(LINE);

// Create the output dir, clearing only its children (never rmSync the dir
// itself: the grader mounts /output as a volume).
mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}
writeFileSync(outFile, LINE, "utf8");
// Read-back guard: a silent short write must never pass as a valid entry.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`wrote ${[...LINE].length} chars to ${outFile}`);
