const integrationTests = '---\ntitle: Integration Tests\nmodule: 23\norder: 3\nconcepts:\n  - Axum TestClient\n  - SQLx test database\n  - Test GET /api/symbols, GET /health\n---\n\n## Key Concepts\n\n- **TestClient** — In-process HTTP client for Axum\n- **Test DB** — Use separate DB or Docker for tests\n\n## Step 1: tests/api_tests.rs\n\nCreate integration tests: call /health, /api/symbols; assert status and body.\n\n## Expected Output\n\n- `cargo test` passes\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add integration tests"\n```\n';
export {
  integrationTests as default
};
