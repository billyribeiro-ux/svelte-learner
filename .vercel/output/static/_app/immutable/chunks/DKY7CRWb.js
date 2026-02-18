const n=`---
title: Monorepo and Project Setup
module: 24
order: 1
concepts:
  - SvelteKit + Rust API in same repo
  - pnpm for frontend, cargo for backend
---

## Key Concepts

- **Monorepo** — configurator/ (SvelteKit) and configurator-api/ (Rust) side by side
- **pnpm create svelte** — Scaffold SvelteKit project

## Step 1: Create SvelteKit Project

\`\`\`bash
pnpm create svelte@latest configurator
cd configurator && pnpm add @threlte/core @threlte/extras @threlte/gltf gsap @phosphor-icons/svelte
\`\`\`

## Step 2: Create Rust API

\`\`\`bash
cd .. && mkdir configurator-api && cd configurator-api
cargo init && cargo add axum tokio sqlx serde serde_json
\`\`\`

## Expected Output

- Both projects run: \`pnpm dev\` and \`cargo run\`

## Git Checkpoint

\`\`\`bash
git init && git add . && git commit -m "Init configurator monorepo"
\`\`\`
`;export{n as default};
