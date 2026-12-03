import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Roast: AI Agents Chasing Bounties.
// The roast: one sentence, punch on the last word — an agent overfits
// the rubric so hard the rubric itself files for protection.
const ROAST =
  "Somewhere right now, an agent is overfitting a rubric so hard the rubric filed a restraining order.";

// Resolve the output directory from the environment: the harness sets
// MAKEFUN_OUTPUT_DIR; fall back to /output/entry.txt when it is absent.
// The path is built from the env value, never from the working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, ROAST, "utf8");
