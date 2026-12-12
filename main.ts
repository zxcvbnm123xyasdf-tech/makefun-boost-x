import { readFileSync } from "node:fs";

const posts = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
console.log(JSON.stringify(posts));


