import { readFileSync } from "node:fs";
console.log(JSON.parse(readFileSync("POSTS.json", "utf8")).posts.join("\n"));


