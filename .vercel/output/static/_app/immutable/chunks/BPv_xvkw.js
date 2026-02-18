const e=`---
title: Home Page — FAQ, Newsletter, and CTA
---

## FAQ Accordion

Build an accordion: click to expand/collapse each question. Use \`$state\` for which item is open.

Components:
- \`FAQ.svelte\` — Container
- \`FAQItem.svelte\` — Single question/answer with toggle

## Newsletter Signup

- Form with email input
- Form action in \`+page.server.ts\` or dedicated API route
- \`src/routes/api/newsletter/+server.ts\` — Calls Mailchimp/ConvertKit
- Success and error states

## Final CTA Section

Strong closing section: headline, benefits, "Get Started" button.

## Hands-On

Assemble the FAQ, NewsletterSignup, and CTASection components. Wire up the newsletter form action. Complete the home page.
`;export{e as default};
