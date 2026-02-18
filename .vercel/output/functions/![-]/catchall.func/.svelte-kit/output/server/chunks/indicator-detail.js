const indicatorDetail = '---\ntitle: Individual Indicator Pages\n---\n\n## Dynamic Route\n\nCreate `src/routes/indicators/[slug]/+page.svelte` and `+page.ts`.\n\n## Load Function\n\n```typescript\nexport function load({ params }) {\n  const indicator = getIndicatorBySlug(params.slug);\n  if (!indicator) throw error(404);\n  return { indicator, related: getRelatedIndicators(indicator) };\n}\n```\n\n## Page Content\n\n- Indicator name, description, features\n- Screenshots/previews\n- Pricing card\n- Related indicators section\n- "Get This Indicator" CTA\n\n## Components\n\n- `IndicatorDetail.svelte`\n- `RelatedIndicators.svelte`\n- `PricingCard.svelte`\n';
export {
  indicatorDetail as default
};
