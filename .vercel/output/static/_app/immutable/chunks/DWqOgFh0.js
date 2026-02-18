const t=`---
title: Integration Tests
module: 23
order: 3
concepts:
  - Axum TestClient
  - SQLx test database
  - Test GET /api/symbols, GET /health
---

## Key Concepts

- **TestClient** — In-process HTTP client for Axum
- **Test DB** — Use separate DB or Docker for tests

## Step 1: tests/api_tests.rs

Create integration tests: call /health, /api/symbols; assert status and body.

## Expected Output

- \`cargo test\` passes

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add integration tests"
\`\`\`
`;export{t as default};
