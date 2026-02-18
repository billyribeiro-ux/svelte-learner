const deployment = "---\ntitle: Deployment\n---\n\n## Adapter\n\nUse `@sveltejs/adapter-vercel` or `@sveltejs/adapter-cloudflare` in `svelte.config.js`.\n\n## Vercel Setup\n\n1. Push code to GitHub\n2. Import project at vercel.com\n3. Add environment variables in dashboard\n4. Deploy\n\n## Cloudflare Pages\n\n1. Connect repo\n2. Build command: `pnpm build`\n3. Output: `.svelte-kit/cloudflare`\n4. Add env vars\n\n## Post-Deployment\n\n- Test all pages and forms\n- Verify analytics (e.g., Plausible)\n- Set up custom domain and SSL\n\n**Your site is live.**\n";
export {
  deployment as default
};
