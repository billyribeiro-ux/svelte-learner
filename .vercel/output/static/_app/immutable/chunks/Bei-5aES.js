const n=`---
title: CSS Grid
---

## What is CSS Grid?

CSS Grid is a two-dimensional layout system. You define rows and columns on a **grid container**; children become **grid items** placed in cells.

\`\`\`css
.dashboard {
  display: grid;
}
\`\`\`

## grid-template-columns

Defines column sizes. Use lengths, \`fr\`, \`auto\`, or repeat:

\`\`\`css
/* Fixed columns */
.grid { grid-template-columns: 200px 200px 200px; }

/* Fractional units (fr) divide available space */
.grid { grid-template-columns: 1fr 1fr 1fr; }        /* 3 equal columns */
.grid { grid-template-columns: 2fr 1fr; }          /* 2:1 ratio */
.grid { grid-template-columns: 1fr 200px 1fr; }    /* Side columns flexible, center fixed */

/* repeat() shorthand */
.grid { grid-template-columns: repeat(3, 1fr); }    /* 3 equal columns */
.grid { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); }
\`\`\`

**\`fr\`** (fraction) — Takes a share of free space. \`1fr 2fr 1fr\` gives middle column twice the width of the sides.

## grid-template-rows

Same idea for rows:

\`\`\`css
.grid {
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto 1fr auto;
}
\`\`\`

## gap

Space between grid cells (replaces gutters):

\`\`\`css
.dashboard { gap: 1rem; }
.dashboard { column-gap: 1.5rem; row-gap: 1rem; }
\`\`\`

## Grid Areas

Name regions and place items by area name:

\`\`\`css
.dashboard {
  display: grid;
  grid-template-columns: 1fr 2fr;
  grid-template-rows: auto 1fr;
  grid-template-areas:
    "header  header"
    "sidebar main";
  gap: 1rem;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
\`\`\`

Items with \`grid-area: header\` go into the "header" region.

## Placing Items

- **Default:** Items flow into cells left-to-right, top-to-bottom.
- **Explicit:** Use \`grid-column\`, \`grid-row\`, or \`grid-area\`:

\`\`\`css
.chart { grid-column: 1 / -1; }     /* Span all columns */
.sidebar { grid-row: 1 / 3; }       /* Span 2 rows */
\`\`\`

\`1 / -1\` means "from line 1 to last line."

## minmax()

Use in templates for flexible but bounded sizing:

\`\`\`css
.grid {
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
}
\`\`\`

Creates as many columns as fit, each at least 250px, sharing space with \`1fr\`.

## Hands-On: Grid Dashboard for Trading Site

1. Create a dashboard layout with header, sidebar, and main:

\`\`\`html
<div class="dashboard">
  <header class="dashboard-header">Market Overview</header>
  <aside class="dashboard-sidebar">
    <h3>Watchlist</h3>
    <ul><li>AAPL</li><li>MSFT</li><li>GOOGL</li></ul>
  </aside>
  <main class="dashboard-main">
    <div class="ticker-card">...</div>
    <div class="ticker-card">...</div>
  </main>
</div>
\`\`\`

2. Add grid styles:

\`\`\`css
.dashboard {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-rows: auto 1fr;
  grid-template-areas:
    "header header"
    "sidebar main";
  gap: 1.5rem;
  min-height: 400px;
}

.dashboard-header { grid-area: header; }
.dashboard-sidebar { grid-area: sidebar; border-right: 1px solid var(--border-color); }
.dashboard-main {
  grid-area: main;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
  align-content: start;
}
\`\`\`

3. Make the main area a nested grid so ticker cards wrap into a responsive grid.

## Git Checkpoint

\`\`\`bash
git add styles.css index.html
git commit -m "Add CSS Grid dashboard: header, sidebar, ticker grid"
\`\`\`

---

**Next up:** Responsive design—making it work on all screen sizes.
`;export{n as default};
