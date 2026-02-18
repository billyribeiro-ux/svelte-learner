const n=`---
title: CSS Fundamentals
---

## What is CSS?

CSS (Cascading Style Sheets) controls how HTML elements look—colors, fonts, spacing, and layout. You write rules: a **selector** (which element) and **properties** (what to change).

\`\`\`css
h1 {
  color: blue;
  font-size: 2rem;
}
\`\`\`

## Basic Selectors

| Selector | Targets |
|----------|---------|
| \`element\` | All elements of that type (\`p\`, \`h2\`, \`div\`) |
| \`.classname\` | Elements with \`class="classname"\` |
| \`#idname\` | Element with \`id="idname"\` (use sparingly) |

\`\`\`css
h1 { color: navy; }
.ticker { font-family: monospace; }
#main-price { font-weight: bold; }
\`\`\`

## Common Properties

- **Colors** — \`color\` (text), \`background-color\`, \`border-color\`
- **Typography** — \`font-family\`, \`font-size\`, \`font-weight\`, \`line-height\`
- **Sizing** — \`width\`, \`height\`, \`margin\`, \`padding\`

## Colors

CSS accepts several formats:

\`\`\`css
.ticker-symbol { color: #1a73e8; }           /* Hex */
.loss { color: rgb(220, 53, 69); }           /* RGB */
.gain { color: rgb(25, 135, 84); }            /* Green for gains */
.price { color: hsl(210, 80%, 50%); }         /* HSL */
\`\`\`

For a trading site: use semantic colors—green for gains, red for losses, blue for links.

## Typography

\`\`\`css
body {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 16px;
  line-height: 1.5;
}

.ticker-symbol { font-family: 'JetBrains Mono', monospace; }
.heading { font-weight: 700; }
\`\`\`

- **\`font-family\`** — Stack fallbacks: \`"Custom Font", system-ui, sans-serif\`
- **\`font-size\`** — Prefer \`rem\` or \`em\` for accessibility (1rem = root font size)
- **\`line-height\`** — 1.4–1.6 for readable body text

## Units

| Unit | Use |
|------|-----|
| \`px\` | Fixed size (border, small gaps) |
| \`rem\` | Root-relative (typography, spacing) |
| \`em\` | Parent-relative |
| \`%\` | Percentage of parent |
| \`vw\` / \`vh\` | Viewport width/height |

\`\`\`css
.price-display {
  font-size: 1.25rem;
  padding: 0.5rem 1rem;
  width: 100%;
  max-width: 20rem;
}
\`\`\`

## Three Ways to Add CSS

There are three ways to apply CSS to your HTML. Understanding each helps you choose the right approach—and prepares you for how Svelte handles styles.

### 1. Inline CSS

Syntax: \`style="property: value; property2: value2"\` directly on an element.

\`\`\`html
<!-- Inline: styles live on the element -->
<p style="color: green; font-weight: bold;">AAPL +2.5%</p>
<p style="color: green; font-weight: bold;">MSFT +1.1%</p>
\`\`\`

**When it's acceptable:** One-off dynamic values. In Svelte, you might use \`style="color: {gain ? 'green' : 'red'}"\` when the color depends on data—that's fine.

**Why avoid for static styles:**
- Not reusable (you repeat the same code on every element)
- Can't use pseudo-classes (\`:hover\`, \`:focus\`)
- Hard to maintain (change 10 elements = edit 10 places)
- Overrides almost everything—hard to override later
- Mixes structure (HTML) with presentation (CSS)

### 2. Internal / Embedded CSS

Styles live in a \`<style>\` tag inside your HTML file, usually in \`<head>\`:

\`\`\`html
<head>
  <style>
    .gain { color: #198754; font-weight: 600; }
    .ticker { font-family: monospace; }
  </style>
</head>
<body>
  <p class="gain">AAPL +2.5%</p>
  <p class="ticker">MSFT</p>
</body>
\`\`\`

**Use case:** Single-page prototypes, quick demos, email templates.

**Limitation:** Not shared across pages. If you have 10 HTML files, you copy the same \`<style>\` block 10 times.

### 3. External CSS (Recommended)

Styles live in a separate \`.css\` file, linked from HTML:

\`\`\`html
<head>
  <link rel="stylesheet" href="styles.css" />
</head>
\`\`\`

**Benefits:**
- Cached by the browser (one file, reused across pages)
- Reusable across your entire site
- Easier to maintain (one place to change colors, fonts, spacing)
- Can split into multiple files (e.g. \`reset.css\`, \`components.css\`)

**Best practice:** Use external stylesheets for production. Inline only for truly dynamic values.

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│ INLINE          <p style="color: red;">Text</p>                  │
│                 • One element, one place                         │
│                 • Avoid for static styles                        │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ INTERNAL        <style> .gain { color: green; } </style>         │
│                 • Single page, in <head>                         │
│                 • OK for quick demos                             │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ EXTERNAL        <link rel="stylesheet" href="styles.css">       │
│                 • Reusable across pages                          │
│                 • Best for production                            │
└─────────────────────────────────────────────────────────────────┘
\`\`\`

## Linking CSS to HTML (External)

In your \`<head>\`:

\`\`\`html
<link rel="stylesheet" href="styles.css" />
\`\`\`

The browser fetches \`styles.css\` and applies its rules to your page.

## BEM: Block Element Modifier

**BEM** is a naming convention that keeps your CSS predictable and avoids class collisions. It translates well to Svelte's component model.

- **Block** — Standalone component (e.g. \`.ticker-card\`)
- **Element** — Part of a block, separated by \`__\` (e.g. \`.ticker-card__symbol\`)
- **Modifier** — Variation of block or element, separated by \`--\` (e.g. \`.ticker-card--gain\`)

**Example: Trading Card with BEM**

\`\`\`html
<article class="ticker-card ticker-card--gain">
  <span class="ticker-card__symbol">AAPL</span>
  <span class="ticker-card__price">$185.50</span>
  <span class="ticker-card__change ticker-card__change--positive">+2.5%</span>
</article>
\`\`\`

\`\`\`css
/* Block */
.ticker-card {
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

/* Elements */
.ticker-card__symbol {
  font-family: monospace;
  font-weight: 700;
}

.ticker-card__price {
  font-size: 1.25rem;
}

.ticker-card__change--positive { color: #198754; }
.ticker-card__change--negative { color: #dc3545; }

/* Block modifier */
.ticker-card--gain { border-left: 4px solid #198754; }
.ticker-card--loss { border-left: 4px solid #dc3545; }
\`\`\`

**BEM in Svelte:** Svelte scopes component styles, so you don't *need* BEM for internal structure—but the mental model helps: component = block, child elements = elements, \`class:gain={quote.change > 0}\` = modifier.

## Try It: Inline vs External CSS

See the difference for yourself. Create these files in your workspace and open them in your browser.

**1. demo-inline.html** (inline—hard to maintain):

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Inline CSS Demo</title>
</head>
<body>
  <h1 style="color: #1a73e8; font-size: 1.75rem;">Portfolio Overview</h1>
  <ul>
    <li><span style="font-family: monospace; font-weight: 600;">AAPL</span> — $185.50</li>
    <li><span style="font-family: monospace; font-weight: 600;">MSFT</span> — $398.20</li>
    <li><span style="font-family: monospace; font-weight: 600;">GOOGL</span> — $140.25</li>
  </ul>
</body>
</html>
\`\`\`

**2. demo-external.html** and **demo-styles.css** (external—recommended):

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>External CSS Demo</title>
  <link rel="stylesheet" href="demo-styles.css" />
</head>
<body>
  <h1>Portfolio Overview</h1>
  <ul>
    <li><span class="ticker">AAPL</span> — $185.50</li>
    <li><span class="ticker">MSFT</span> — $398.20</li>
    <li><span class="ticker">GOOGL</span> — $140.25</li>
  </ul>
</body>
</html>
\`\`\`

\`\`\`css
/* demo-styles.css */
* { box-sizing: border-box; }
body { font-family: system-ui, sans-serif; font-size: 1rem; }

h1 { color: #1a73e8; font-size: 1.75rem; }
.ticker { font-family: monospace; font-weight: 600; }
\`\`\`

**3. Open both in your browser.** They look the same. Now imagine you want to change the ticker color to blue—which file is easier to edit?

## Hands-On: Style Your Trading Page

1. Create \`styles.css\` in the same folder as \`index.html\`.

2. Add a reset and base styles:

\`\`\`css
* { box-sizing: border-box; }
body { font-family: system-ui, sans-serif; font-size: 1rem; }
\`\`\`

3. Style headings and ticker symbols:

\`\`\`css
h1 { color: #1a73e8; font-size: 1.75rem; }
.ticker { font-family: monospace; font-weight: 600; }
\`\`\`

4. Add classes to your HTML:

\`\`\`html
<h1>Portfolio Overview</h1>
<ul>
  <li><span class="ticker">AAPL</span> — $185.50</li>
  <li><span class="ticker">MSFT</span> — $398.20</li>
</ul>
\`\`\`

5. Link the stylesheet in \`index.html\` and refresh to see the changes.

## Git Checkpoint

\`\`\`bash
git add styles.css index.html
git commit -m "Add CSS fundamentals: typography, colors, units"
\`\`\`

---

**Next up:** Box model—understanding padding, margin, and border.
`;export{n as default};
