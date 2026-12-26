// Boost X entry for make.fun bounty boost-x-daily-20261225-2000.
//
// The entry itself is the four public quote posts listed in POSTS.json,
// all from @ihwh4i, each quoting a different @makefunai post, carrying
// make.fun / @makefunai and the entrant's play code
// (makefun-forge-lamp-sauce), with each quoted make.fun post liked from
// the same account.
//
// This program validates POSTS.json and copies it, byte for byte, into
// the output directory. Node 22+, standard library only, no network.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");

const raw = readFileSync(sourcePath, "utf8");
const data: unknown = JSON.parse(raw);

if (typeof data !== "object" || data === null || !("posts" in data)) {
  throw new Error('POSTS.json must be an object with a "posts" array');
}

const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}

const pattern = /^https:\/\/x\.com\/ihwh4i\/status\/\d+$/;
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    throw new Error(`Invalid post address: ${String(post)}`);
  }
  if (seen.has(post)) {
    throw new Error(`Duplicate post address: ${post}`);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
