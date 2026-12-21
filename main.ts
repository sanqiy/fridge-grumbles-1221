import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The refrigerator at 2 AM, door open, cold voice, taking stock.
// Bounty cap: 139 characters.
const grumble =
  "2 AM again? The pickles have seen things, the leftovers are plotting, " +
  "and I am one warm soda from quitting.";

if (grumble.includes("\n")) throw new Error("entry must be a single line");
if (grumble.length > 139) throw new Error(`over 139: ${grumble.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), grumble + "\n", "utf8");
console.log(grumble);
