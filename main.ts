// Boost-X entry: hand in the list of the entrant's X posts.
// Copies POSTS.json (the 4 quote posts by @0xvannnx) to /output
// so the house can read the addresses and score them.
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
copyFileSync("POSTS.json", "/output/POSTS.json");
console.log("copied POSTS.json to /output/POSTS.json");
