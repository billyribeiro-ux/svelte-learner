const settingUpRemoteFunctions = '---\ntitle: Setting Up Remote Functions\nmodule: 17\norder: 2\nconcepts:\n  - experimental: { remoteFunctions: true }\n  - .remote.ts files\n  - Export async function, client import\n---\n\n## Key Concepts\n\n- **Config** — svelte.config.js kit.experimental\n- **File** — $lib/*.remote.ts, export async functions\n- **Client** — Import and call; runs on server, returns to client\n\n## Hands-On\n\nEnable remote functions. Create $lib/indicators.remote.ts with getIndicators(). Call from page. Verify data loads.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add remote functions setup"\n```\n';
export {
  settingUpRemoteFunctions as default
};
