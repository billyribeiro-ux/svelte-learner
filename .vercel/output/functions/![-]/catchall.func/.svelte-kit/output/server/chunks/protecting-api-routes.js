const protectingApiRoutes = '---\ntitle: Protecting API Routes\nmodule: 10\norder: 4\nconcepts:\n  - getUser() in +server.ts\n  - Return 401 when unauthorized\n  - Never trust the client\n---\n\n## Key Concepts\n\n- **API routes** — Receive event with cookies; same getUser() pattern\n- **401 Unauthorized** — When no valid session\n- **Example** — GET /api/download/[id] must verify purchase\n\n## Hands-On\n\nCreate protected API route (e.g., GET /api/me). Verify 401 when not logged in.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Protect API routes with auth check"\n```\n';
export {
  protectingApiRoutes as default
};
