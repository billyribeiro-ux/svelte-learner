const n=`---
title: Setup & Architecture
module: 7
order: 1
---

## Project Overview

Build a marketing site for **Trading Indicators**—a fictional product that sells technical analysis indicators. This project applies SvelteKit, design systems, and TypeScript to a real-world landing page and multi-page site.

## Step 1: SvelteKit Init

Create a new SvelteKit project with TypeScript and skeleton template:

\`\`\`bash
npm create svelte@latest trading-indicators-site
\`\`\`

When prompted:

- **Template:** Skeleton project
- **Add ESLint:** Yes
- **Add Prettier:** Yes
- **Add Playwright:** Optional
- **Add Vitest:** Optional
- **Initialize Git:** Yes

\`\`\`bash
cd trading-indicators-site
npm install
npm run dev
\`\`\`

Confirm the app runs at \`http://localhost:5173\`.

### File Structure

\`\`\`
trading-indicators-site/
├── src/
│   ├── lib/
│   │   ├── components/
│   │   ├── types/
│   │   └── data/
│   ├── routes/
│   │   ├── +layout.svelte
│   │   ├── +page.svelte
│   │   ├── +layout.server.ts
│   │   └── about/
│   │       └── +page.svelte
│   └── app.html
├── static/
├── svelte.config.js
└── package.json
\`\`\`

## Step 2: Design System

Create CSS variables for colors, typography, and spacing in \`src/app.css\` and import it in the root layout.

Create \`src/app.css\`:

\`\`\`css
/* Design tokens */
:root {
  /* Colors */
  --color-primary: #0ea5e9;
  --color-primary-dark: #0284c7;
  --color-secondary: #64748b;
  --color-accent: #f59e0b;
  --color-bg: #f8fafc;
  --color-bg-dark: #0f172a;
  --color-text: #1e293b;
  --color-text-muted: #64748b;

  /* Typography */
  --font-sans: system-ui, -apple-system, sans-serif;
  --font-mono: ui-monospace, monospace;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;

  /* Spacing */
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;

  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
}
\`\`\`

Import in \`src/routes/+layout.svelte\`:

\`\`\`svelte
<script>
  import '../app.css';
<\/script>
{@render children()}
\`\`\`

## Step 3: TypeScript Types

Create shared types in \`src/lib/types/indicator.ts\`:

\`\`\`typescript
export interface Indicator {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: 'trend' | 'momentum' | 'volatility' | 'volume';
  features: string[];
}
\`\`\`

## Step 4: Data Files

Create mock data in \`src/lib/data/indicators.ts\`:

\`\`\`typescript
import type { Indicator } from '$lib/types/indicator';

export const indicators: Indicator[] = [
  {
    id: '1',
    slug: 'ma-crossover',
    name: 'MA Crossover Pro',
    tagline: 'Catch trend reversals early',
    description: 'Dual moving average crossover system with customizable periods.',
    price: 49,
    category: 'trend',
    features: ['50/200 SMA', 'Alerts', 'Backtest ready']
  },
  {
    id: '2',
    slug: 'rsi-momentum',
    name: 'RSI Momentum',
    tagline: 'Overbought/oversold signals',
    description: 'RSI with divergences and custom thresholds.',
    price: 39,
    category: 'momentum',
    features: ['14-period default', 'Divergence detection', 'Sound alerts']
  }
  // Add more as needed
];
\`\`\`

## Hands-On Checklist

1. [ ] Run \`npm create svelte@latest\` and configure project
2. [ ] Create \`src/app.css\` with design tokens
3. [ ] Create \`src/lib/types/indicator.ts\`
4. [ ] Create \`src/lib/data/indicators.ts\` with at least 3 indicators
5. [ ] Import \`app.css\` in \`+layout.svelte\`
6. [ ] Run \`npm run dev\` and verify setup

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Project setup: SvelteKit init, design system, types, data files"
\`\`\`

---

**Next up:** Layout & Navigation—Header, Nav, Footer, Logo, MobileMenu.
`;export{n as default};
