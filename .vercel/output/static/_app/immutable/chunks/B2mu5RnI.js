const e=`---
title: Deployment
---

## Adapter

Use \`@sveltejs/adapter-vercel\` or \`@sveltejs/adapter-cloudflare\` in \`svelte.config.js\`.

## Vercel Setup

1. Push code to GitHub
2. Import project at vercel.com
3. Add environment variables in dashboard
4. Deploy

## Cloudflare Pages

1. Connect repo
2. Build command: \`pnpm build\`
3. Output: \`.svelte-kit/cloudflare\`
4. Add env vars

## Post-Deployment

- Test all pages and forms
- Verify analytics (e.g., Plausible)
- Set up custom domain and SSL

**Your site is live.**
`;export{e as default};
