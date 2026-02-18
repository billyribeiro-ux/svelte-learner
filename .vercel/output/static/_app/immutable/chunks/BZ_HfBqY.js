const n=`---
title: Structured Logging (tracing)
module: 23
order: 1
concepts:
  - tracing and tracing-subscriber
  - #[tracing::instrument]
  - Structured logs (JSON or pretty)
---

## Key Concepts

- **tracing** — Structured logging; spans for request context
- **#[instrument]** — Auto-log function entry/exit and args

## Step 1: Add tracing

\`\`\`bash
cargo add tracing tracing-subscriber
\`\`\`

Init subscriber in main. Add \`#[tracing::instrument]\` to handlers.

## Expected Output

- Logs show request context and handler execution

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add structured logging with tracing"
\`\`\`
`;export{n as default};
