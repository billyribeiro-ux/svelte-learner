const purchaseConfirmationEmail = '---\ntitle: Purchase Confirmation Email\nmodule: 15\norder: 4\nconcepts:\n  - Content: thanks, license key, dashboard link\n  - Subject line\n  - End-to-end test\n---\n\n## Key Concepts\n\n- **Receipt** — Users expect it\n- **Include key** — So they have it even if browser closed\n- **Subject** — "Your [Indicator Name] license key"\n- **Test** — Stripe test mode, test cards\n\n## Hands-On\n\nFinalize purchase confirmation email. Test end-to-end. Document testing steps.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Complete purchase confirmation email"\n```\n';
export {
  purchaseConfirmationEmail as default
};
