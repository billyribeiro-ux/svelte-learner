const contactPage = "---\ntitle: Contact Page\n---\n\n## Contact Form\n\nFields: name, email, subject, message. Server-side validation.\n\n## Form Action\n\n`src/routes/contact/+page.server.ts`:\n\n```typescript\nexport const actions = {\n  default: async ({ request }) => {\n    const formData = await request.formData();\n    // Validate, send email, return { errors } or redirect\n  }\n};\n```\n\n## Security\n\n- Honeypot field (hidden, bot trap)\n- Rate limiting (consider)\n- Sanitize input\n\n## Components\n\n- `ContactForm.svelte`\n- `ContactInfo.svelte` — Sidebar with email, social links\n";
export {
  contactPage as default
};
