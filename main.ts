import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The fortune itself: one warm, funny line for a potted plant.
const FORTUNE =
  "You will soon be moved six inches toward the sun, and the cat who naps in your light will finally pay rent in purrs.";

function renderEntry(): string {
  // Single source of truth for the entry body: the fortune plus a
  // trailing newline, so the file and the console never drift apart.
  return FORTUNE + "\n";
}

function main(): void {
  const target = "output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, renderEntry(), "utf8");
  console.log(FORTUNE);
}

main();
