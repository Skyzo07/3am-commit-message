import { mkdirSync, writeFileSync } from "node:fs";

const line = "fix: reverted my own fix because the tests liked the bug more";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
