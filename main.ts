// The One Percent Excuse — make.fun entry
// Writes exactly one line: the excuse a laptop gives for dying at 1% battery.
// Deterministic: the same line on every run. Node stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line. Angle: the laptop resigns from its job — a formal resignation
// letter delivered at one percent, with the punchline that it takes the
// user's browser history to the grave. First person throughout, one breath,
// no charging-cable / save-your-work / update gag.
const LINE =
  "Dear user, I resign: one percent battery, zero percent patience, and I'm taking your browser history to the grave with me.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
