const t=`---
title: End-to-End Tests
module: 29
order: 4
concepts:
  - Playwright or Axum TestClient
  - Config to quote flow
---

## Key Concepts

- **E2E** — Full flow: load product, select options, get quote
- **Playwright** — Browser tests for frontend
- **TestClient** — API-only E2E for backend

## Step 1: E2E Tests

Add Playwright test or API test for config-to-quote flow.

## Expected Output

- E2E tests pass

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add E2E tests"
\`\`\`
`;export{t as default};
