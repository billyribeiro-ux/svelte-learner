const structuredLogging = '---\ntitle: Structured Logging (tracing)\nmodule: 23\norder: 1\nconcepts:\n  - tracing and tracing-subscriber\n  - #[tracing::instrument]\n  - Structured logs (JSON or pretty)\n---\n\n## Key Concepts\n\n- **tracing** — Structured logging; spans for request context\n- **#[instrument]** — Auto-log function entry/exit and args\n\n## Step 1: Add tracing\n\n```bash\ncargo add tracing tracing-subscriber\n```\n\nInit subscriber in main. Add `#[tracing::instrument]` to handlers.\n\n## Expected Output\n\n- Logs show request context and handler execution\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add structured logging with tracing"\n```\n';
export {
  structuredLogging as default
};
