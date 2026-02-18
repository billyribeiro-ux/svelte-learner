const adminLayoutAndGuard = "---\ntitle: Admin Layout and Guard\nmodule: 14\norder: 1\nconcepts:\n  - (admin) layout group\n  - Role check in +layout.server.ts\n  - Admin sidebar, breadcrumb\n---\n\n## Key Concepts\n\n- **Admin guard** — role === 'admin' required\n- **Layout** — Different sidebar: Sales, Subscribers, Indicators\n- **Nav link** — Admin link in Header (only for admins)\n\n## Hands-On\n\nCreate (admin)/admin layout and server load. Role check. Admin sidebar. Add admin link to Header (conditional).\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m \"Add admin layout and guard\"\n```\n";
export {
  adminLayoutAndGuard as default
};
