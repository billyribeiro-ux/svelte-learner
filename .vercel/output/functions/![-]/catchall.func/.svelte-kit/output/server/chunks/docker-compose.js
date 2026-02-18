const dockerCompose = '---\ntitle: Docker Compose\nmodule: 23\norder: 4\nconcepts:\n  - Dockerfile for Rust\n  - docker-compose: postgres, api, frontend\n---\n\n## Key Concepts\n\n- **Dockerfile** — Multi-stage: build Rust binary; minimal runtime image\n- **docker-compose** — Orchestrate postgres, API, and optionally SvelteKit\n\n## Step 1: Dockerfile and compose\n\nCreate Dockerfile for trading-room-api. docker-compose.yml with postgres and api services.\n\n## Expected Output\n\n- `docker-compose up` runs full stack locally\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add Docker Compose"\n```\n';
export {
  dockerCompose as default
};
