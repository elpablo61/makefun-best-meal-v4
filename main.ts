import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I ate 23 dumplings at Lao Chen's on a rainy Thursday in 2019, and the 23rd was still steaming when the owner wrote 'regular' on my tab.";

mkdirSync("/output", { recursive: true });
// Gate check: the entry must be 1-200 characters of real text, one sentence
// (exactly one terminal period, no embedded newline).
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0 || LINE.includes("\n") || (LINE.match(/\./g) || []).length !== 1) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}
writeFileSync("/output/entry.txt", LINE, "utf8");
