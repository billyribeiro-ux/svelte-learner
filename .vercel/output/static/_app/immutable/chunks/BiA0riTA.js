const n=`---
title: Responsive Design
---

## Why Responsive?

Users view sites on phones, tablets, and desktops. Responsive design adjusts layout, typography, and spacing so content works on any screen size.

## The Viewport Meta Tag

Ensure the viewport is set for mobile devices:

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
\`\`\`

Without this, mobile browsers may zoom out to show the full desktop layout.

## Media Queries

Media queries apply CSS only when conditions are met:

\`\`\`css
/* Styles for screens 768px and up */
@media (min-width: 768px) {
  .ticker-list { grid-template-columns: repeat(2, 1fr); }
}

/* Styles for screens under 600px */
@media (max-width: 600px) {
  nav { flex-direction: column; }
  .ticker-card { padding: 0.75rem; }
}
\`\`\`

Common conditions: \`min-width\`, \`max-width\`, \`min-height\`, \`orientation: landscape\`.

## Mobile-First Approach

Start with mobile styles, then enhance for larger screens:

\`\`\`css
/* Base = mobile */
.ticker-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Tablet and up */
@media (min-width: 600px) {
  .ticker-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .ticker-list {
    grid-template-columns: repeat(3, 1fr);
  }
}
\`\`\`

Easier to add complexity than to strip it away.

## Breakpoints

Choose breakpoints based on content, not specific devices:

| Breakpoint | Typical use |
|------------|-------------|
| 480px | Large phones |
| 600px | Tablets (portrait) |
| 768px | Tablets (landscape), small laptops |
| 1024px | Desktops |
| 1280px | Large desktops |

\`\`\`css
@media (min-width: 600px) { /* tablet */ }
@media (min-width: 1024px) { /* desktop */ }
\`\`\`

## clamp() for Fluid Typography

\`clamp(min, preferred, max)\` keeps values within a range. Great for fluid font sizes:

\`\`\`css
h1 {
  font-size: clamp(1.5rem, 4vw + 1rem, 2.5rem);
}
\`\`\`

- Below 1.5rem: stays at 1.5rem
- Above 2.5rem: stays at 2.5rem
- Between: scales with viewport

\`\`\`css
body { font-size: clamp(1rem, 0.9rem + 0.25vw, 1.125rem); }
\`\`\`

## Fluid Spacing and Widths

\`\`\`css
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(1rem, 5vw, 2rem);
}
\`\`\`

Use \`max-width\` on containers so content doesn't stretch too wide on large screens.

## Hands-On: Responsive Trading Site

1. Ensure viewport meta is in all HTML files.

2. Make the dashboard mobile-first:

\`\`\`css
.dashboard {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: auto auto 1fr;
  grid-template-areas:
    "header"
    "sidebar"
    "main";
}

@media (min-width: 768px) {
  .dashboard {
    grid-template-columns: 200px 1fr;
    grid-template-rows: auto 1fr;
    grid-template-areas:
      "header header"
      "sidebar main";
  }
}
\`\`\`

3. Add fluid typography:

\`\`\`css
h1 { font-size: clamp(1.25rem, 2vw + 1rem, 1.75rem); }
\`\`\`

4. Use \`clamp()\` for padding:

\`\`\`css
main { padding: clamp(1rem, 4vw, 2rem); }
\`\`\`

5. Resize the browser and test on DevTools device emulation.

## Git Checkpoint

\`\`\`bash
git add styles.css index.html
git commit -m "Responsive design: mobile-first, breakpoints, clamp()"
\`\`\`

---

**Next up:** Transitions and animation—polish and feedback.
`;export{n as default};
