const authUiInHeader = '---\ntitle: Auth UI in Header\nmodule: 9\norder: 4\nconcepts:\n  - Conditional render: Sign In vs user email + Sign Out\n  - Logout form action\n  - Progressive enhancement\n---\n\n## Key Concepts\n\n- **Conditional UI** — If user: show email + Sign Out; else: Sign In / Sign Up links\n- **Logout** — Form with post action calling supabase.auth.signOut()\n- **Redirect** — To home after logout\n\n## Hands-On\n\nUpdate Header. Show auth state. Implement logout action.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add auth state to header"\n```\n';
export {
  authUiInHeader as default
};
