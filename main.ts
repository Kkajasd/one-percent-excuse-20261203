// One Percent Excuse — writes the graded one-line entry to /output/entry.txt.
// Node stdlib only: no network, no dependencies, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The graded line is built from two halves joined with a single space,
// so the sentence is assembled from parts instead of one long literal.
const LINE = [
  "Dear user, I resign: one percent battery, zero percent patience,",
  "and I'm taking your browser history to the grave with me.",
].join(" ");

// Local testing can redirect the output with OUTPUT_PATH; the graded run
// uses the default /output/entry.txt.
const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
