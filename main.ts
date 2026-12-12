import { readFileSync } from "node:fs";
console.log(JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")).posts.join("\n"));


