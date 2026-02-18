const deployment = '---\ntitle: Deployment\nmodule: 23\norder: 5\nconcepts:\n  - Deploy Rust to Fly.io or Railway\n  - Deploy SvelteKit to Vercel\n  - Environment variables\n---\n\n## Key Concepts\n\n- **Fly.io / Railway** — Run Rust binary; add Postgres\n- **Vercel** — SvelteKit static/SSR; set API_URL for fetch\n\n## Step 1: Deploy\n\nDeploy API to Fly.io or Railway. Deploy frontend to Vercel. Configure DATABASE_URL, CORS_ORIGIN, VITE_API_URL.\n\n## Expected Output\n\n- Production URLs work end-to-end\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add deployment configuration"\n```\n';
export {
  deployment as default
};
