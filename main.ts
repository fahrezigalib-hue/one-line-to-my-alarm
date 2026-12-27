import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line You Say to Your Alarm Clock
const line =
  "Five more minutes and I swear I will get up, exercise, and forgive you for every morning you have ever ruined.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
