const pricingRulesEngine = '---\ntitle: Pricing Rules Engine\nmodule: 29\norder: 2\nconcepts:\n  - pricing.rs\n  - Apply rules from DB\n  - Return line items\n---\n\n## Key Concepts\n\n- **Pricing as data** — Rules in DB; engine applies them\n- **Line items** — Base + each option; sum = total\n\n## Step 1: pricing.rs\n\nModule that fetches rules, applies to config, returns line items and total.\n\n## Expected Output\n\n- Quote returns correct price breakdown\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add pricing rules engine"\n```\n';
export {
  pricingRulesEngine as default
};
