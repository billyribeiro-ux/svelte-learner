const healthMetrics = '---\ntitle: Health and Metrics\nmodule: 23\norder: 2\nconcepts:\n  - /metrics endpoint\n  - Simple JSON or Prometheus format\n---\n\n## Key Concepts\n\n- **Metrics** — Request counts, latency, DB pool usage (optional)\n- **Prometheus** — Industry standard format for scraping\n\n## Step 1: Add /metrics\n\nReturn JSON with uptime, request count, or Prometheus text. Optional: add metrics crate.\n\n## Expected Output\n\n- GET /metrics returns metrics data\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add health and metrics endpoint"\n```\n';
export {
  healthMetrics as default
};
