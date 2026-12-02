// Boost-X entry: hand in the list of the entrant's X posts.
// Reads POSTS.json (the quote posts by @0xvannnx), validates each
// address is a real X post URL, then copies it to /output so the
// house can read the addresses and score them.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const data = JSON.parse(readFileSync("POSTS.json", "utf8"));
const posts = data.posts;
if (!Array.isArray(posts)) throw new Error("POSTS.json must hold {\"posts\": [...]}");
const pattern = /^https:\/\/x\.com\/[^/]+\/status\/\d+$/;
for (const url of posts) {
  if (typeof url !== "string" || !pattern.test(url)) {
    throw new Error("not a valid X post URL: " + String(url));
  }
}
console.log("handing in " + posts.length + " post(s) from @0xvannnx");
if (posts.length < 1 || posts.length > 4) {
  throw new Error("boost-x allows 1 to 4 posts, got " + posts.length);
}

mkdirSync("/output", { recursive: true });
copyFileSync("POSTS.json", "/output/POSTS.json");
console.log("copied POSTS.json to /output/POSTS.json");
