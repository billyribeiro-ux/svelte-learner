const e=`---
title: What Are Remote Functions?
module: 17
order: 1
concepts:
  - Server functions callable from client
  - Type-safe, auto HTTP under hood
  - Experimental, no static build
---

## Key Concepts

- **Paradigm** — Call server function like local; SvelteKit generates HTTP + fetch
- **Type-safe** — Args and return flow through
- **Experimental** — APIs may change; evaluate for production

## Teaching

Remote functions are a new paradigm. Instead of load + fetch, you write async function getUserPurchases() and call it from a component. SvelteKit compiles it. Feels local, runs on server. Experimental—use for learning or new projects.

## No Code Yet

Read SvelteKit remote functions docs. Understand the concept.
`;export{e as default};
