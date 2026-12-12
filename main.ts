import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Four stars: he shares his fries and cries into my fur, but 'just going for a ride' has ended at the vet six times.";

// Dispatch limit is 140 characters (the competition gate allows 199);
// keep the stricter bound and require exactly one sentence.
const sentenceEndings = line.match(/[.!?]+(?=["']?\s|$)/g) ?? [];
if (line.length > 140 || line.includes("\n") || sentenceEndings.length !== 1) {
  throw new Error(
    `entry must be one sentence of at most 140 characters, got ${line.length} characters and ${sentenceEndings.length} endings`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
