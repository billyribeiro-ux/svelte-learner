const e2eTests = '---\ntitle: End-to-End Tests\nmodule: 29\norder: 4\nconcepts:\n  - Playwright or Axum TestClient\n  - Config to quote flow\n---\n\n## Key Concepts\n\n- **E2E** — Full flow: load product, select options, get quote\n- **Playwright** — Browser tests for frontend\n- **TestClient** — API-only E2E for backend\n\n## Step 1: E2E Tests\n\nAdd Playwright test or API test for config-to-quote flow.\n\n## Expected Output\n\n- E2E tests pass\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add E2E tests"\n```\n';
export {
  e2eTests as default
};
