const t=`---
title: Health and Metrics
module: 23
order: 2
concepts:
  - /metrics endpoint
  - Simple JSON or Prometheus format
---

## Key Concepts

- **Metrics** — Request counts, latency, DB pool usage (optional)
- **Prometheus** — Industry standard format for scraping

## Step 1: Add /metrics

Return JSON with uptime, request count, or Prometheus text. Optional: add metrics crate.

## Expected Output

- GET /metrics returns metrics data

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add health and metrics endpoint"
\`\`\`
`;export{t as default};
