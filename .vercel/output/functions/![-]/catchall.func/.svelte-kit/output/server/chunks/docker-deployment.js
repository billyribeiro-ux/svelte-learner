const dockerDeployment = '---\ntitle: Docker and Deployment\nmodule: 29\norder: 5\nconcepts:\n  - Dockerfile for API\n  - docker-compose\n  - Deploy API and SvelteKit\n---\n\n## Key Concepts\n\n- **Dockerfile** — Build Rust API\n- **docker-compose** — postgres, api, optionally frontend\n- **Deploy** — Fly.io/Railway for API; Vercel for SvelteKit\n\n## Step 1: Docker and Deploy\n\nCreate Dockerfile, docker-compose. Deploy both services.\n\n## Expected Output\n\n- Production deployment works\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add Docker and deployment"\n```\n';
export {
  dockerDeployment as default
};
