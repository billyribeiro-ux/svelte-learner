const validationWithZod = '---\ntitle: Validation with Zod\nmodule: 17\norder: 4\nconcepts:\n  - Remote functions are public\n  - Validate all inputs\n  - z.object(), schema.parse()\n---\n\n## Key Concepts\n\n- **Public** — Anyone can call; validate everything\n- **Zod** — Declarative schemas, clear errors\n- **Entry point** — Validate at top of every remote function\n\n## Hands-On\n\nAdd Zod to getUserPurchases. Validate userId is UUID. Add validation to any remote function with user input.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add Zod validation to remote functions"\n```\n';
export {
  validationWithZod as default
};
