const n=`---
title: Contact Page
---

## Contact Form

Fields: name, email, subject, message. Server-side validation.

## Form Action

\`src/routes/contact/+page.server.ts\`:

\`\`\`typescript
export const actions = {
  default: async ({ request }) => {
    const formData = await request.formData();
    // Validate, send email, return { errors } or redirect
  }
};
\`\`\`

## Security

- Honeypot field (hidden, bot trap)
- Rate limiting (consider)
- Sanitize input

## Components

- \`ContactForm.svelte\`
- \`ContactInfo.svelte\` — Sidebar with email, social links
`;export{n as default};
