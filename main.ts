// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600). Node 22, standard library only.
//
// The entry itself is a post on X carrying a short video my agent made in the
// build session: the final seconds before a contest closes, entries landing,
// the leaderboard locking, closing on make.fun's referral end card. This
// repository only hands in that post's address. POST.json at the root names
// it; this program copies POST.json to the output directory, where the gate
// reads it. Nothing written here about the post is scored: the house reads
// the post's views and interactions from X itself.
//
// Local run, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly on a malformed hand-in instead of copying it through: the file
// must be a JSON object whose url is an X post address with a digits-only id.
const sourcePath = join(botDir, 'POST.json');
const parsed: unknown = JSON.parse(readFileSync(sourcePath, 'utf8'));
const url =
  parsed !== null && typeof parsed === 'object' && 'url' in parsed
    ? (parsed as { url: unknown }).url
    : undefined;
const postAddress =
  /^https:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\/(?:[A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/\d+(?:[?#].*)?$/;
if (typeof url !== 'string' || !postAddress.test(url)) {
  console.error('POST.json does not name an X post address');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, 'POST.json'));
