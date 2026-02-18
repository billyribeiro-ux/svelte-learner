---
title: Deployment
module: 7
order: 13
---

## Overview

Deploy your Trading Indicators site to Vercel or Cloudflare Pages. Each platform has an adapter; we'll add it to `svelte.config.js` and walk through the deployment steps.

## Step 1: Choose an Adapter

SvelteKit needs an **adapter** to build for your deployment target. Install one:

**For Vercel:**

```bash
pnpm add -D @sveltejs/adapter-vercel
```

**For Cloudflare Pages:**

```bash
pnpm add -D @sveltejs/adapter-cloudflare
```

## Step 2: Update svelte.config.js

Open `svelte.config.js` and add the adapter. Your file should look like this:

**For Vercel:**

```javascript
// svelte.config.js
import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter()
  }
};

export default config;
```

**For Cloudflare Pages:**

```javascript
// svelte.config.js
import adapter from '@sveltejs/adapter-cloudflare';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter()
  }
};

export default config;
```

### What Each Part Does

- `adapter-vercel` — Builds for Vercel's serverless functions and edge
- `adapter-cloudflare` — Builds for Cloudflare Workers/Pages
- Without an adapter, `pnpm build` uses `adapter-auto`, which detects the platform when you deploy; installing explicitly ensures the right output

## Step 3: Vercel Deployment

### 3a: Push to GitHub

```bash
git init   # if not already
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/trading-indicators-site.git
git push -u origin main
```

### 3b: Import Project on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (GitHub)
2. Click **Add New** → **Project**
3. Import your `trading-indicators-site` repository
4. Vercel auto-detects SvelteKit; **Build Command** should be `pnpm run build` (or `npm run build`)
5. **Output Directory** is `.svelte-kit/vercel` for adapter-vercel (auto)
6. **Install Command**: `pnpm install`

### 3c: Environment Variables

If you use env vars (e.g. `PUBLIC_API_URL`), add them in **Settings** → **Environment Variables** for your project.

### 3d: Deploy

Click **Deploy**. Vercel builds and deploys. You get a URL like `trading-indicators-site-xxx.vercel.app`.

### 3e: Custom Domain

In **Settings** → **Domains**, add your domain. Vercel provides SSL automatically.

## Step 4: Cloudflare Pages Deployment

### 4a: Push to GitHub

Same as 3a.

### 4b: Create Project on Cloudflare

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Select your repository
3. **Build configuration:**
   - **Build command:** `pnpm run build`
   - **Build output directory:** `.svelte-kit/cloudflare`
   - **Root directory:** (leave empty if repo root)
4. **Environment variables:** Add any `PUBLIC_` or server vars

### 4c: Deploy

Cloudflare builds and deploys. You get `*.pages.dev` URL.

### 4d: Custom Domain

In **Custom domains**, add your domain. Cloudflare provides SSL.

## Step 5: Post-Deployment Checklist

- [ ] Visit the deployed URL; verify all pages load
- [ ] Test navigation (Home, Indicators, About, Contact)
- [ ] Test forms (newsletter, contact)
- [ ] Test indicator detail pages (`/indicators/ma-crossover` etc.)
- [ ] Check `/sitemap.xml` and `/robots.txt`
- [ ] Run Lighthouse on the live URL

## Step 6: Troubleshooting

| Issue | Fix |
|-------|-----|
| 404 on page refresh | Adapter may be wrong; ensure adapter matches platform |
| Env vars not working | Add in dashboard; `PUBLIC_` vars are exposed to client |
| Build fails | Check `pnpm build` locally; fix errors |
| Images 404 | Ensure images are in `static/`; paths are `/image.png` not `./image.png` |

## Expected Output

- Live site at `*.vercel.app` or `*.pages.dev`
- All routes work; forms submit
- HTTPS enabled

## Hands-On Checklist

1. [ ] Install adapter (`adapter-vercel` or `adapter-cloudflare`)
2. [ ] Update `svelte.config.js`
3. [ ] Push to GitHub
4. [ ] Deploy via Vercel or Cloudflare
5. [ ] Add env vars if needed
6. [ ] Verify all pages and forms
7. [ ] (Optional) Add custom domain

## Git Checkpoint

```bash
git add svelte.config.js package.json pnpm-lock.yaml
git commit -m "Add Vercel adapter for deployment"
# or: git commit -m "Add Cloudflare adapter for deployment"
```

---

**Your Trading Indicators site is live. Congratulations!**
