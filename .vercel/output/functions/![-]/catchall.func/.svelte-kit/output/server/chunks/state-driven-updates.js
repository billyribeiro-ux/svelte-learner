const stateDrivenUpdates = '---\ntitle: $state-Driven Updates\nmodule: 21\norder: 4\nconcepts:\n  - $derived for geometry when ohlcv changes\n  - Reactive updates without full rebuild\n---\n\n## Key Concepts\n\n- **$derived** — When ohlcv changes, derived geometry updates; Threlte re-renders\n- **No full scene rebuild** — Update geometry attributes; Three.js handles it\n\n## Step 1: Refine Components\n\nUse `$derived` to compute geometry from ohlcv. When WebSocket pushes new data, state updates and chart refreshes.\n\n## Expected Output\n\n- Real-time data updates the 3D chart smoothly\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add $state-driven 3D updates"\n```\n';
export {
  stateDrivenUpdates as default
};
