import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Start smaller than your pride wants: make the bed, send one honest message, and let today be proof, not a verdict.";

// One plain, doable sentence for a fresh start: proof today, not a verdict.
if (entry.trim().length < 1 || entry.length > 120) {
  throw new Error("entry must be 1-120 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
