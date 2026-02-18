const e=`---
title: Environment Variables and Configuration
---

## .env Files

Never commit \`.env\` to git. Add to \`.gitignore\`. Create \`.env.example\` to document required variables:

\`\`\`plaintext
PUBLIC_ANALYTICS_ID=
NEWSLETTER_API_KEY=
\`\`\`

## SvelteKit Env Modules

- \`$env/static/private\` — Build-time, server-only
- \`$env/static/public\` — Build-time, exposed to client (prefix with \`PUBLIC_\`)
- \`$env/dynamic/private\` — Runtime, server
- \`$env/dynamic/public\` — Runtime, client

## Usage

\`\`\`typescript
import { NEWSLETTER_API_KEY } from '$env/static/private';
import { PUBLIC_ANALYTICS_ID } from '$env/static/public';
\`\`\`

## Security

Never expose API keys to the client. Use server-side routes (\`+page.server.ts\`, \`+server.ts\`) for secrets.

## Hands-On

Set up env vars for newsletter API and contact form. Use them in server routes only.
`;export{e as default};
