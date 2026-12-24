// Boost X entry for 25 December 2026: lists the quote posts handed in
// for this round, read from POSTS.json beside this file.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const posts: string[] = JSON.parse(raw);

if (posts.length === 0) {
  console.log("No posts handed in yet for the 2026-12-25 round.");
}
console.log(`Boost X 2026-12-25: ${posts.length} post(s) entered`);
for (const [index, url] of posts.entries()) {
  console.log(`${index + 1}. ${url}`);
}
