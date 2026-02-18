const n=`---
title: Text and Content Elements
---

## Headings

Headings create a hierarchy for your content. Use **one** \`h1\` per page (the main topic), then \`h2\`, \`h3\`, and so on in order.

\`\`\`html
<h1>Stock Market Basics</h1>
<h2>Understanding Market Orders</h2>
<h3>Limit Orders vs. Market Orders</h3>
\`\`\`

Never skip levels (e.g., \`h1\` then \`h4\`). Screen readers and search engines rely on this structure.

## Paragraphs

Wrap blocks of text in \`<p>\` tags. The browser adds spacing between paragraphs automatically.

\`\`\`html
<p>The stock market is where shares of publicly traded companies are bought and sold.</p>
<p>Prices move based on supply and demand, news, and market sentiment.</p>
\`\`\`

## Lists: Ordered and Unordered

- **Unordered lists** (\`ul\` + \`li\`) — Bullet points. Use for items without a specific order.
- **Ordered lists** (\`ol\` + \`li\`) — Numbered. Use for steps or rankings.

\`\`\`html
<ul>
  <li>Stocks</li>
  <li>Bonds</li>
  <li>ETFs</li>
</ul>

<ol>
  <li>Open a brokerage account</li>
  <li>Fund your account</li>
  <li>Place your first trade</li>
</ol>
\`\`\`

## Bold and Italic

- **\`<strong>\`** — Important text. Renders bold. Use for emphasis, not decoration.
- **\`<em>\`** — Emphasized text. Renders italic. Use for stress or terms.

\`\`\`html
<p>The <strong>S&P 500</strong> is a market-cap weighted index of 500 large U.S. companies. <em>Market cap</em> means the total value of all outstanding shares.</p>
\`\`\`

Prefer semantic tags over \`<b>\` and \`<i>\`—they convey meaning, not just style.

## Semantic Text Elements

| Tag | Purpose |
|-----|---------|
| \`<strong>\` | Strong importance |
| \`<em>\` | Emphasis |
| \`<mark>\` | Highlighted (like a highlighter) |
| \`<small>\` | Fine print, disclaimers |
| \`<code>\` | Inline code (e.g., ticker symbols) |
| \`<time>\` | Dates and times (use \`datetime\` attribute) |

\`\`\`html
<p>Trading hours: <time datetime="09:30">9:30 AM</time> to <time datetime="16:00">4:00 PM</time> ET.</p>
<p>Consider <code>AAPL</code> and <code>MSFT</code> for long-term growth.</p>
\`\`\`

## Hands-On: Build a Stock Summary Section

Update your \`index.html\` body to include:

\`\`\`html
<h1>Portfolio Overview</h1>
<p>Welcome to your <strong>trading dashboard</strong>. Here's a quick summary of key concepts.</p>

<h2>Asset Classes</h2>
<ul>
  <li>Equities (stocks)</li>
  <li>Fixed income (bonds)</li>
  <li>Commodities</li>
</ul>

<h2>Getting Started</h2>
<ol>
  <li>Research your first investment</li>
  <li>Set a budget</li>
  <li>Place a practice trade</li>
</ol>
\`\`\`

Preview in the browser and verify headings, paragraphs, and lists render correctly.

## Git Checkpoint

\`\`\`bash
git add index.html
git commit -m "Add text and content elements: headings, lists, semantic tags"
\`\`\`

---

**Next up:** Links and images—connecting pages and adding visuals.
`;export{n as default};
