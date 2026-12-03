import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
// One line, three beats: 417 screenshots, one deleted door code, the porch.

const pick =
  "You took 417 screenshots of me at 1% and never once plugged me in, so I deleted the one with your door code — enjoy the porch";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${pick}\n`, "utf8");
