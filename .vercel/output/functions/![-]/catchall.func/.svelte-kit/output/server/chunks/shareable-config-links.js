const shareableConfigLinks = '---\ntitle: Shareable Config Links\nmodule: 27\norder: 4\nconcepts:\n  - Share button copies URL\n  - Load config from query params\n---\n\n## Key Concepts\n\n- **navigator.clipboard.writeText** — Copy full URL\n- **Same URL** — Recipient loads and sees same config\n\n## Step 1: Share Button\n\nButton copies current URL (with params) to clipboard. Recipient pastes and sees same config.\n\n## Expected Output\n\n- Share works; links are shareable\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add shareable config links"\n```\n';
export {
  shareableConfigLinks as default
};
