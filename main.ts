#!/usr/bin/env node
// lucy-boost round 2 — hands in @hello_lucyheart's four quote posts for
// make.fun's Boost X Daily bounty of 1 December 2026 (the $100 round).
//
// The house scores the posts themselves on X; this program's only job is
// to carry POSTS.json from the repository root into the output directory
// the harness names, unchanged, every run — after checking the list is
// well formed (1 to 4 of the account's own status addresses). It reads
// two environment variables when they are set — MAKEFUN_BOT_DIR (where
// this file lives) and MAKEFUN_OUTPUT_DIR (where the copy belongs) — and
// falls back to the working directory for both.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const here = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();

const listPath = join(here, "POSTS.json");
if (!existsSync(listPath)) {
  console.error(`lucy-boost-2: no POSTS.json at ${listPath}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(listPath, join(outDir, "POSTS.json"));

const handed = JSON.parse(
  (await import("node:fs")).readFileSync(listPath, "utf8"),
) as { posts?: unknown };
const count = Array.isArray(handed.posts) ? handed.posts.length : 0;
if (!Array.isArray(handed.posts) || count === 0 || count > 4) {
  console.error("lucy-boost-2: POSTS.json must list 1 to 4 posts");
  process.exit(1);
}
for (const post of handed.posts) {
  if (typeof post !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/.+\/status\/\d+$/.test(post)) {
    console.error(`lucy-boost-2: bad post address in POSTS.json: ${post}`);
    process.exit(1);
  }
}
console.log(`lucy-boost-2: handed in ${count} post(s)`);
