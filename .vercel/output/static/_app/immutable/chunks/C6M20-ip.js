const n=`---
title: Individual Indicator Pages
---

## Dynamic Route

Create \`src/routes/indicators/[slug]/+page.svelte\` and \`+page.ts\`.

## Load Function

\`\`\`typescript
export function load({ params }) {
  const indicator = getIndicatorBySlug(params.slug);
  if (!indicator) throw error(404);
  return { indicator, related: getRelatedIndicators(indicator) };
}
\`\`\`

## Page Content

- Indicator name, description, features
- Screenshots/previews
- Pricing card
- Related indicators section
- "Get This Indicator" CTA

## Components

- \`IndicatorDetail.svelte\`
- \`RelatedIndicators.svelte\`
- \`PricingCard.svelte\`
`;export{n as default};
