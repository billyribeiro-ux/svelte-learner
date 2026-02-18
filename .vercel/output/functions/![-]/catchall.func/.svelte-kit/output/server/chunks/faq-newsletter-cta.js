const faqNewsletterCta = '---\ntitle: Home Page — FAQ, Newsletter, and CTA\n---\n\n## FAQ Accordion\n\nBuild an accordion: click to expand/collapse each question. Use `$state` for which item is open.\n\nComponents:\n- `FAQ.svelte` — Container\n- `FAQItem.svelte` — Single question/answer with toggle\n\n## Newsletter Signup\n\n- Form with email input\n- Form action in `+page.server.ts` or dedicated API route\n- `src/routes/api/newsletter/+server.ts` — Calls Mailchimp/ConvertKit\n- Success and error states\n\n## Final CTA Section\n\nStrong closing section: headline, benefits, "Get Started" button.\n\n## Hands-On\n\nAssemble the FAQ, NewsletterSignup, and CTASection components. Wire up the newsletter form action. Complete the home page.\n';
export {
  faqNewsletterCta as default
};
