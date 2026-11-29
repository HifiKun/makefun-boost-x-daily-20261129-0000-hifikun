// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261129-0000). Runs on Node 22, standard library only.
//
// What it does: copy POSTS.json from the repository root into /output/,
// where the grader reads it. Nothing more. The entry itself is the four
// quote posts on X listed in POSTS.json — all from @HifiKun, each quoting
// a different one of @makefunai's newest posts and carrying @makefunai plus
// the play code in its own words. The house reads each post's reposts,
// quotes and likes from X; nothing this program writes is scored.
//
// Local run (outside the grader's container, where MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
  console.log(`POSTS.json copied to ${join(outputDir, "POSTS.json")}`);
}

try {
  main();
} catch (err) {
  console.error(`POSTS.json could not be copied: ${(err as Error).message}`);
  process.exit(1);
}
