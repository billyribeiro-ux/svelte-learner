---
title: Contact Page
module: 7
order: 9
---

## Overview

Build the `/contact` page with a contact form (name, email, subject, message), server-side validation, a honeypot field for bot protection, and a sidebar with contact info. Uses form actions from the Form Actions lesson.

## File Paths

```
src/routes/contact/
├── +page.svelte
└── +page.server.ts

src/lib/
├── utils/
│   └── validation.ts
└── components/
    ├── ContactForm.svelte
    └── ContactInfo.svelte
```

## Step 1: Create Validation Utilities

Create `src/lib/utils/validation.ts` with this **entire** contents:

```typescript
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function sanitizeString(input: string, maxLength: number): string {
  return input
    .trim()
    .slice(0, maxLength)
    .replace(/[<>]/g, '');
}

export type ContactFormErrors = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  honeypot?: string;
};

export function validateContactForm(formData: FormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const name = formData.get('name')?.toString() ?? '';
  if (!name.trim()) {
    errors.name = 'Name is required.';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or less.';
  }

  const email = formData.get('email')?.toString() ?? '';
  if (!email.trim()) {
    errors.email = 'Email is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const subject = formData.get('subject')?.toString() ?? '';
  if (!subject.trim()) {
    errors.subject = 'Subject is required.';
  } else if (subject.length > 200) {
    errors.subject = 'Subject must be 200 characters or less.';
  }

  const message = formData.get('message')?.toString() ?? '';
  if (!message.trim()) {
    errors.message = 'Message is required.';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2000 characters or less.';
  }

  const honeypot = formData.get('website')?.toString();
  if (honeypot) {
    errors.honeypot = 'Invalid submission.';
  }

  return errors;
}
```

### What Each Part Does

- `isValidEmail` — Basic regex; in production consider `zod` or `validator`
- `sanitizeString` — Trims, limits length, removes `<` and `>` to reduce XSS risk
- `validateContactForm` — Returns an object of field errors; empty object means valid
- **Honeypot** — Hidden field named `website`; bots fill it, humans don't. If present, reject the submission

## Step 2: Create ContactForm Component

Create `src/lib/components/ContactForm.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import { page } from '$app/stores';
  import { enhance } from '$app/forms';
  import type { ContactFormErrors } from '$lib/utils/validation';

  let { errors }: { errors?: ContactFormErrors } = $props();
</script>

<form method="POST" action="?/contact" use:enhance class="contact-form">
  <!-- Honeypot: hidden from users, bots will fill it -->
  <div class="hp" aria-hidden="true">
    <label for="website">Website (leave empty)</label>
    <input type="text" id="website" name="website" tabindex="-1" autocomplete="off" />
  </div>

  <div class="field">
    <label for="name">Name *</label>
    <input
      type="text"
      id="name"
      name="name"
      required
      maxlength="100"
      value={$page.form?.type === 'failure' && $page.form.data?.name ? $page.form.data.name : ''}
      aria-invalid={errors?.name ? 'true' : undefined}
      aria-describedby={errors?.name ? 'name-error' : undefined}
    />
    {#if errors?.name}
      <span id="name-error" class="error">{errors.name}</span>
    {/if}
  </div>

  <div class="field">
    <label for="email">Email *</label>
    <input
      type="email"
      id="email"
      name="email"
      required
      maxlength="254"
      value={$page.form?.type === 'failure' && $page.form.data?.email ? $page.form.data.email : ''}
      aria-invalid={errors?.email ? 'true' : undefined}
    />
    {#if errors?.email}
      <span class="error">{errors.email}</span>
    {/if}
  </div>

  <div class="field">
    <label for="subject">Subject *</label>
    <input
      type="text"
      id="subject"
      name="subject"
      required
      maxlength="200"
      value={$page.form?.type === 'failure' && $page.form.data?.subject ? $page.form.data.subject : ''}
      aria-invalid={errors?.subject ? 'true' : undefined}
    />
    {#if errors?.subject}
      <span class="error">{errors.subject}</span>
    {/if}
  </div>

  <div class="field">
    <label for="message">Message *</label>
    <textarea
      id="message"
      name="message"
      required
      maxlength="2000"
      rows="5"
      aria-invalid={errors?.message ? 'true' : undefined}
    >{$page.form?.type === 'failure' && $page.form.data?.message ? $page.form.data.message : ''}</textarea>
    {#if errors?.message}
      <span class="error">{errors.message}</span>
    {/if}
  </div>

  <button type="submit">Send Message</button>
</form>

<style>
  .hp {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }
  .contact-form {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
  }
  label {
    font-weight: 600;
    font-size: var(--text-sm);
  }
  input, textarea {
    padding: var(--space-2) var(--space-4);
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: var(--radius-md);
  }
  input[aria-invalid='true'], textarea[aria-invalid='true'] {
    border-color: #dc2626;
  }
  .error {
    font-size: var(--text-sm);
    color: #dc2626;
  }
  button {
    padding: var(--space-2) var(--space-6);
    background: var(--color-primary);
    color: white;
    border: none;
    border-radius: var(--radius-md);
    font-weight: 600;
    cursor: pointer;
    align-self: flex-start;
  }
  button:hover { opacity: 0.9; }
</style>
```

### What Each Part Does

- **Honeypot** — `position: absolute; left: -9999px` hides it visually; `tabindex="-1"` keeps it out of tab order; `autocomplete="off"` reduces autofill
- `value={...}` — On validation failure, preserve user input so they don't retype
- `aria-invalid` — Screen readers announce "invalid" when there's an error
- `aria-describedby` — Links input to the error message for screen readers

## Step 3: Create ContactInfo Component

Create `src/lib/components/ContactInfo.svelte` with this **entire** contents:

```svelte
<script lang="ts">
</script>

<aside class="contact-info" aria-labelledby="contact-info-heading">
  <h2 id="contact-info-heading">Get in Touch</h2>
  <p class="email">
    <strong>Email:</strong>
    <a href="mailto:support@tradingindicators.com">support@tradingindicators.com</a>
  </p>
  <p class="social">
    <strong>Follow:</strong>
    <a href="https://twitter.com/tradingindicators" rel="noopener noreferrer" target="_blank">Twitter</a>
    ·
    <a href="https://youtube.com/@tradingindicators" rel="noopener noreferrer" target="_blank">YouTube</a>
  </p>
</aside>

<style>
  .contact-info {
    padding: var(--space-6);
    background: var(--color-bg);
    border-radius: var(--radius-lg);
  }
  h2 { font-size: var(--text-xl); margin-bottom: var(--space-4); }
  p { margin: 0 0 var(--space-4); }
  a {
    color: var(--color-primary);
    text-decoration: none;
  }
  a:hover { text-decoration: underline; }
</style>
```

### What Each Part Does

- `rel="noopener noreferrer"` — Security when opening external links in new tab
- `target="_blank"` — Opens in new tab; always pair with `rel` for security

## Step 4: Create Form Action in +page.server.ts

Create `src/routes/contact/+page.server.ts` with this **entire** contents:

```typescript
import { fail } from '@sveltejs/kit';
import { validateContactForm, sanitizeString } from '$lib/utils/validation';

export const actions = {
  contact: async ({ request }) => {
    const formData = await request.formData();

    const errors = validateContactForm(formData);
    if (Object.keys(errors).length > 0) {
      return fail(400, {
        errors,
        name: formData.get('name')?.toString() ?? '',
        email: formData.get('email')?.toString() ?? '',
        subject: formData.get('subject')?.toString() ?? '',
        message: formData.get('message')?.toString() ?? ''
      });
    }

    const name = sanitizeString(formData.get('name')?.toString() ?? '', 100);
    const email = formData.get('email')?.toString()?.trim().toLowerCase() ?? '';
    const subject = sanitizeString(formData.get('subject')?.toString() ?? '', 200);
    const message = sanitizeString(formData.get('message')?.toString() ?? '', 2000);

    // In production: send email via Resend, SendGrid, Nodemailer, etc.
    // await sendContactEmail({ name, email, subject, message });
    console.log('Contact form:', { name, email, subject, message });

    return { success: true };
  }
};
```

### What Each Part Does

- `fail(400, { errors, name, email, ... })` — Returns validation errors and preserved values
- `Object.keys(errors).length > 0` — If any field has an error, return failure
- `sanitizeString` — Removes dangerous characters before storing or emailing
- `console.log` — Placeholder; replace with real email sending

## Step 5: Create the Contact Page

Create `src/routes/contact/+page.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import { page } from '$app/stores';
  import ContactForm from '$lib/components/ContactForm.svelte';
  import ContactInfo from '$lib/components/ContactInfo.svelte';
  import type { ContactFormErrors } from '$lib/utils/validation';

  let errors = $derived(
    $page.form?.type === 'failure' && $page.form.data?.errors
      ? ($page.form.data.errors as ContactFormErrors)
      : undefined
  );
</script>

<main class="contact-page">
  <h1>Contact Us</h1>
  <p class="intro">Have a question or feedback? We'd love to hear from you.</p>

  <div class="contact-layout">
    <div class="form-wrapper">
      {#if $page.form?.type === 'success'}
        <div class="success-message" role="alert">
          Thanks for reaching out! We'll get back to you within 24 hours.
        </div>
      {:else}
        <ContactForm {errors} />
      {/if}
    </div>
    <ContactInfo />
  </div>
</main>

<style>
  .contact-page {
    max-width: 900px;
    margin: 0 auto;
    padding: var(--space-8);
  }
  h1 { margin-bottom: var(--space-2); }
  .intro {
    color: var(--color-text-muted);
    margin-bottom: var(--space-8);
  }
  .contact-layout {
    display: grid;
    grid-template-columns: 1fr 280px;
    gap: var(--space-12);
  }
  @media (max-width: 768px) {
    .contact-layout {
      grid-template-columns: 1fr;
    }
  }
  .success-message {
    padding: var(--space-6);
    background: color-mix(in srgb, var(--color-primary) 15%, white);
    border: 1px solid var(--color-primary);
    border-radius: var(--radius-md);
    color: var(--color-primary);
  }
</style>
```

### What Each Part Does

- `$derived` — Computes `errors` from `$page.form`; updates when form is submitted
- Success message — After successful submit, hide form and show confirmation
- `role="alert"` — Screen readers announce the success message

## Expected Output

- Form submits; invalid fields show error messages
- Valid submit shows success message and hides form
- Honeypot: if a bot fills the hidden "website" field, submission is rejected

## Hands-On Checklist

1. [ ] Create `src/lib/utils/validation.ts` with validateContactForm and sanitizeString
2. [ ] Create `ContactForm.svelte` with honeypot, fields, and error display
3. [ ] Create `ContactInfo.svelte` with email and social links
4. [ ] Create `contact/+page.server.ts` with contact action
5. [ ] Create `contact/+page.svelte` with form, sidebar, and success state
6. [ ] Test validation (empty fields, invalid email)
7. [ ] Test success flow

## Git Checkpoint

```bash
git add src/lib/utils/validation.ts src/lib/components/ContactForm.svelte src/lib/components/ContactInfo.svelte src/routes/contact
git commit -m "Add contact page with form, validation, and honeypot"
```

---

**Next up:** SEO and Meta Tags—SEO component, sitemap, robots.txt.
</think>

<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
StrReplace