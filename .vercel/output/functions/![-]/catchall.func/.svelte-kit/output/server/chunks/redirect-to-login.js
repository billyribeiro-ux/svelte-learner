const redirectToLogin = "---\ntitle: Redirect to Login\nmodule: 10\norder: 1\nconcepts:\n  - redirect(302, '/login')\n  - ?redirectTo for preserving destination\n  - Server-side enforcement\n---\n\n## Key Concepts\n\n- **Server enforcement** — Never rely on client-only hiding\n- **redirect()** — From @sveltejs/kit; throw in load when !user\n- **redirectTo** — After login, send user to intended page\n\n## Hands-On\n\nCreate dashboard `+page.server.ts`. In load, check user. If null, redirect to login with redirectTo. Update login action to use redirectTo.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m \"Protect dashboard route\"\n```\n";
export {
  redirectToLogin as default
};
