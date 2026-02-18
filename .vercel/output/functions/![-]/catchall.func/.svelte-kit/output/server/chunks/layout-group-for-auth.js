const layoutGroupForAuth = '---\ntitle: Layout Group for Auth\nmodule: 10\norder: 2\nconcepts:\n  - (dashboard) layout group\n  - Shared auth check in +layout.server.ts\n  - Parentheses = no URL segment\n---\n\n## Key Concepts\n\n- **Layout groups** — (dashboard) groups routes without affecting URLs\n- **Single check** — All dashboard child routes protected by one layout load\n- **Structure** — (dashboard)/dashboard/+page.svelte, (dashboard)/dashboard/purchases/...\n\n## Hands-On\n\nCreate (dashboard) layout group. Move auth check to +layout.server.ts. Add dashboard home.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Use layout group for dashboard auth"\n```\n';
export {
  layoutGroupForAuth as default
};
