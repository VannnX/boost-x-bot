// Boost-X entry: hand in the list of the entrant's X posts.
// Reads POSTS.json (the quote posts by @0xvannnx) from beside this
// program (the grader runs with its working directory at /, so a
// relative path would miss it), validates each address is a real X
// post URL and that there are 1 to 4 of them, then writes the list
// fresh to the output directory so the house can read the addresses
// and score them.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw);
const posts = data.posts;
if (!Array.isArray(posts)) throw new Error("POSTS.json must hold {\"posts\": [...]}");
const pattern = /^https:\/\/x\.com\/[^/]+\/status\/\d+$/;
for (const url of posts) {
  if (typeof url !== "string" || !pattern.test(url)) {
    throw new Error("not a valid X post URL: " + String(url));
  }
}
if (posts.length < 1 || posts.length > 4) {
  throw new Error("boost-x allows 1 to 4 posts, got " + posts.length);
}
console.log("handing in " + posts.length + " post(s) from @0xvannnx");

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "POSTS.json");
writeFileSync(outFile, raw, { mode: 0o644 });
chmodSync(outFile, 0o644); // the grader reads /output as another user
console.log("wrote POSTS.json to " + outFile);
