// Entry hand-in for makefun-x-reposts-02.
//
// The whole entry lives on X: a handful of posts from one account, each
// answering a different @makefunai post. This program's only job is to
// deliver the address list — POSTS.json, sitting beside it in the repo —
// to the output folder the grader inspects. Before copying, it sanity-
// checks the list so a malformed file fails loudly here instead of
// silently at grading time.
//
// Directory contract (same as the harness expects):
//   MAKEFUN_BOT_DIR    where POSTS.json is read from   (default: /bot)
//   MAKEFUN_OUTPUT_DIR where POSTS.json is written to  (default: /output)

import { readFileSync, copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const MAX_POSTS = 15;

// The shapes of address the house accepts: an x.com or twitter.com status
// URL, optionally behind a www. or mobile. host, or the /i/web/ form.
const STATUS_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]+\/status|i\/web\/status)\/\d+(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Read POSTS.json and return its post addresses, or stop with a reason.
function loadPostList(file: string): string[] {
  let raw: string;
  try {
    raw = readFileSync(file, 'utf8');
  } catch {
    fail(`cannot read ${file}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail(`${file} is not valid JSON`);
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    fail('POSTS.json must be a JSON object of the form {"posts": [...]}');
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json has no "posts" array');
  }
  if (posts.length < 1 || posts.length > MAX_POSTS) {
    fail(`expected between 1 and ${MAX_POSTS} posts, found ${posts.length}`);
  }
  for (const item of posts) {
    if (typeof item !== 'string' || !STATUS_URL.test(item)) {
      fail(`not an X status address: ${String(item)}`);
    }
  }
  return posts as string[];
}

function main(): void {
  const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

  const sourceFile = join(sourceDir, 'POSTS.json');
  const targetFile = join(outputDir, 'POSTS.json');

  const posts = loadPostList(sourceFile);

  // Copy the file exactly as written — the grader compares the list we
  // hand in, so the bytes travel untouched rather than re-serialised.
  mkdirSync(outputDir, { recursive: true });
  try {
    copyFileSync(sourceFile, targetFile);
  } catch (err) {
    fail(`could not write ${targetFile}: ${(err as Error).message}`);
  }

  console.log(`Handed in ${posts.length} post(s): POSTS.json -> ${targetFile}`);
}

main();
