// worst-excuse-k-reply-v2: copies entry.txt into the grader output directory.
// The entry is a single-line excuse for replying "k" to a three-paragraph message.
// Paths are resolved from this file's own location and the MAKEFUN_* env vars,
// never from the process working directory, because the grader runs from /.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));

const entry = readFileSync(join(botDir, "entry.txt"), "utf8");
const lines = entry.replace(/\r\n/g, "\n").split("\n");
if (lines.length !== 2 || lines[0].trim() === "" || lines[1] !== "") {
  throw new Error("entry.txt must be exactly one non-empty line followed by a trailing newline");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Round-trip check: what we wrote must be byte-identical to what we read.
const back = readFileSync(outPath, "utf8");
if (back !== entry) {
  throw new Error("round-trip check failed: output differs from entry.txt");
}
console.log(`wrote ${outPath} (${entry.length - 1} chars, 1 line)`);
