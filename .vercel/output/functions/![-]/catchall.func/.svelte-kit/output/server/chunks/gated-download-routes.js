const gatedDownloadRoutes = '---\ntitle: Gated Download Routes\nmodule: 12\norder: 2\nconcepts:\n  - GET /api/download/[indicatorId]\n  - Verify auth and purchase\n  - Stream file, 403 if unauthorized\n---\n\n## Key Concepts\n\n- **Gate** — Check before serving; never expose paid files publicly\n- **Verify** — User logged in AND has purchase for this indicator\n- **Stream** — Content-Disposition: attachment for download\n\n## Hands-On\n\nPlace indicator files in server-only location or Supabase Storage. Create download route. Verify purchase. Stream file. Add download button in dashboard.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add gated download route"\n```\n';
export {
  gatedDownloadRoutes as default
};
