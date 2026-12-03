import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 20% I begged for Low Power Mode, at 10% for a cable, at 1% you chose rug restorations.";

if (line.length < 1 || line.length > 200) throw new Error("entry must be 1-200 characters");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
