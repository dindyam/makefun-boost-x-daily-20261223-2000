// Boost X daily 2026-12-23: four liked and quoted @makefunai pool posts.
// The canonical record, with pool and quote URLs, is POSTS.json.
import data from "./POSTS.json" with { type: "json" };
for (const post of data.posts) console.log(post.pool, "->", post.quote);
