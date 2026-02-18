const n=`---
title: Validation with Zod
module: 17
order: 4
concepts:
  - Remote functions are public
  - Validate all inputs
  - z.object(), schema.parse()
---

## Key Concepts

- **Public** — Anyone can call; validate everything
- **Zod** — Declarative schemas, clear errors
- **Entry point** — Validate at top of every remote function

## Hands-On

Add Zod to getUserPurchases. Validate userId is UUID. Add validation to any remote function with user input.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add Zod validation to remote functions"
\`\`\`
`;export{n as default};
