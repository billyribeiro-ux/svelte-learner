const quoteValidation = '---\ntitle: Quote Endpoint Validation\nmodule: 29\norder: 1\nconcepts:\n  - Validate config against product schema\n  - Return 400 if invalid\n---\n\n## Key Concepts\n\n- **Validation** — Check variantId, optionIds exist and belong to product\n- **400 Bad Request** — Invalid config returns error JSON\n\n## Step 1: Validate in Handler\n\nBefore pricing, validate config. Return 400 with message if invalid.\n\n## Expected Output\n\n- Invalid requests rejected\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add quote validation"\n```\n';
export {
  quoteValidation as default
};
