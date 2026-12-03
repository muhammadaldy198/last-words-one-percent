import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line = "You typed 'we need to talk' at 2:47 a.m. and left it unsent for a week; at 1%, I'm pressing send and taking the reply to the grave.";
// The unsent draft is the hostage; the reply is the punchline, last.
const target = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
