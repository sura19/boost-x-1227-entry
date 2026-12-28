// Boost-X entry program for boost-x-daily-20261227-2000 (Node 22, stdlib only).
// Final build: POSTS.json names the four @Surabos19 quote posts for this round.
// The scored entry is the set of X posts named in POSTS.json; the house reads
// that file from the repository itself. This program's only job is to place a
// byte-identical copy of POSTS.json into the output directory and exit 0, the
// same way on every run, with no network access and no installed packages.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath: string = join(botDir, "POSTS.json");
const targetPath: string = join(outputDir, "POSTS.json");

// Fail loudly on a malformed list instead of handing the grader a file the
// house would refuse anyway: POSTS.json must be {"posts": [...]} naming
// between one and four post addresses, each a non-empty string. The raw
// bytes are still copied unchanged below, so the output stays deterministic.
function checkPostList(raw: string): void {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("POSTS.json must hold a JSON object");
  }
  const posts: unknown = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error("POSTS.json posts must list 1 to 4 addresses");
  }
  for (const address of posts) {
    if (typeof address !== "string" || address.trim() === "") {
      throw new Error("every POSTS.json address must be a non-empty string");
    }
  }
}

try {
  checkPostList(readFileSync(sourcePath, "utf8"));
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);
} catch (err) {
  console.error(`boost-x entry failed: ${(err as Error).message}`);
  process.exit(1);
}
