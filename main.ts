import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Okay Mama, one more story, but if I fall asleep in the middle it doesn't count and you owe me another one.";

if (line.trim().length === 0 || line.length > 120 || line.includes("\n")) {
  throw new Error(`Invalid entry: ${line.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
