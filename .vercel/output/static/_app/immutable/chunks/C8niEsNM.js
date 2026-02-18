const n=`---
title: PDF or Summary Generation
module: 29
order: 3
concepts:
  - Optional genpdf in Rust
  - JSON summary for client
---

## Key Concepts

- **PDF** — Optional: use genpdf or similar in Rust
- **JSON** — Simpler: return summary; client renders or prints

## Step 1: Summary Response

Extend quote response with formatted summary. Optionally add PDF generation.

## Expected Output

- Quote includes print-friendly summary

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add quote summary"
\`\`\`
`;export{n as default};
