const n=`---
title: Box Model
---

## The CSS Box Model

Every element is a box with four layers, from inside out:

1. **Content** — The text or child elements
2. **Padding** — Space between content and border
3. **Border** — The visible edge
4. **Margin** — Space between this element and others

\`\`\`
  margin
  ┌─────────────────────────┐
  │  border                 │
  │  ┌───────────────────┐  │
  │  │  padding           │  │
  │  │  ┌─────────────┐   │  │
  │  │  │  content    │   │  │
  │  │  └─────────────┘   │  │
  │  └───────────────────┘  │
  └─────────────────────────┘
\`\`\`

## box-sizing

By default, \`width\` and \`height\` apply only to the content box. Adding padding or border increases the total size. Use \`box-sizing: border-box\` so that \`width\` includes padding and border:

\`\`\`css
* {
  box-sizing: border-box;
}
\`\`\`

Now a \`width: 200px\` element with \`padding: 20px\` stays 200px total.

## Padding

Padding adds space inside the element, between content and border.

\`\`\`css
/* All sides */
.card { padding: 16px; }

/* Vertical | Horizontal */
.card { padding: 12px 24px; }

/* Top | Right | Bottom | Left (clockwise) */
.card { padding: 8px 16px 12px 16px; }

/* Individual sides */
.card { padding-top: 8px; padding-bottom: 12px; }
\`\`\`

For a trading card: \`padding: 1rem;\` gives breathing room inside each ticker block.

## Margin

Margin adds space outside the element, between it and siblings.

\`\`\`css
article { margin-bottom: 1.5rem; }
.card { margin: 0 auto; }  /* Centering: 0 top/bottom, auto left/right */
\`\`\`

- Use \`margin: 0 auto\` with a fixed \`max-width\` to center a block.
- Margins can **collapse** (adjacent vertical margins combine). Only the larger one shows.

## Border

\`\`\`css
.card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}
\`\`\`

Shorthand: \`border: width style color\`. Common styles: \`solid\`, \`dashed\`, \`none\`. \`border-radius\` rounds corners.

## display

Elements have a default \`display\` that affects layout:

| Value | Behavior |
|-------|----------|
| \`block\` | Takes full width, stacks vertically (div, p, h1) |
| \`inline\` | Flows with text, no width/height (span, a) |
| \`inline-block\` | Inline flow but accepts width/height |
| \`flex\` | Flexbox layout (covered later) |
| \`grid\` | Grid layout (covered later) |
| \`none\` | Hidden, removed from flow |

\`\`\`css
.ticker { display: inline-block; padding: 0.25rem 0.5rem; }
.nav a { display: inline-block; margin-right: 1rem; }
\`\`\`

## Hands-On: Card Layout for Ticker Blocks

1. Create a \`.ticker-card\` class:

\`\`\`css
.ticker-card {
  box-sizing: border-box;
  width: 100%;
  max-width: 280px;
  padding: 1rem;
  margin-bottom: 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: #fff;
}
\`\`\`

2. Use it in your HTML:

\`\`\`html
<div class="ticker-card">
  <span class="ticker">AAPL</span>
  <span class="price">$185.50</span>
</div>
<div class="ticker-card">
  <span class="ticker">MSFT</span>
  <span class="price">$398.20</span>
</div>
\`\`\`

3. Add spacing between nav links:

\`\`\`css
nav a {
  display: inline-block;
  margin-right: 1rem;
  padding: 0.25rem 0;
}
\`\`\`

4. Inspect in DevTools: select an element and view the box model diagram. **What you'll see:** In Chrome/Edge, right-click a \`.ticker-card\` → Inspect → the Elements panel shows the box model (content, padding, border, margin) visually.

## Try It: See the Box Model

Create \`demo-box.html\` and open it. Then inspect the \`.card\` element in DevTools to see the layers:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Box Model Demo</title>
  <style>
    * { box-sizing: border-box; }
    .card {
      width: 200px;
      padding: 20px;
      margin: 20px;
      border: 4px solid #1a73e8;
      background: #f0f7ff;
    }
  </style>
</head>
<body>
  <div class="card">Content (padding inside, border around, margin outside)</div>
</body>
</html>
\`\`\`

Right-click the gray box → Inspect → hover over the elements in the Styles panel to see padding (green), border (orange), margin (yellow).

## Git Checkpoint

\`\`\`bash
git add styles.css index.html
git commit -m "Apply box model: padding, margin, border, display"
\`\`\`

---

**Next up:** Selectors and specificity—targeting elements precisely.
`;export{n as default};
