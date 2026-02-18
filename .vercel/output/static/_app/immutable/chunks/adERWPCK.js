const n=`---
title: Flexbox
---

## What is Flexbox?

Flexbox arranges items in a row or column with control over alignment, spacing, and growth. Set \`display: flex\` on a parent—the **flex container**. Its direct children become **flex items**.

\`\`\`css
.ticker-list {
  display: flex;
}
\`\`\`

## Main Axis and Cross Axis

- **Main axis** — Direction items flow (default: horizontal, left to right)
- **Cross axis** — Perpendicular to main (default: vertical)

Use \`flex-direction\` to change the main axis:

| Value | Main axis |
|-------|-----------|
| \`row\` | Horizontal (default) |
| \`row-reverse\` | Horizontal, reversed |
| \`column\` | Vertical |
| \`column-reverse\` | Vertical, reversed |

\`\`\`css
.ticker-list { flex-direction: column; }
\`\`\`

## justify-content

Aligns items along the **main axis**:

| Value | Effect |
|-------|--------|
| \`flex-start\` | Start of axis (default) |
| \`flex-end\` | End of axis |
| \`center\` | Centered |
| \`space-between\` | Equal space between items |
| \`space-around\` | Space around each item |
| \`space-evenly\` | Equal space everywhere |

\`\`\`css
.nav { display: flex; justify-content: space-between; }
.ticker-list { justify-content: center; }
\`\`\`

## align-items

Aligns items along the **cross axis**:

| Value | Effect |
|-------|--------|
| \`flex-start\` | Start |
| \`flex-end\` | End |
| \`center\` | Centered |
| \`stretch\` | Stretch to fill (default) |
| \`baseline\` | Align text baselines |

\`\`\`css
.ticker-card {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
\`\`\`

## gap

Adds space between flex items (replaces margins in many cases):

\`\`\`css
.ticker-list { gap: 1rem; }
.nav { gap: 1.5rem; }
\`\`\`

## flex Shorthand on Items

- **\`flex-grow\`** — Can the item grow to fill space? (0 = no, 1 = yes)
- **\`flex-shrink\`** — Can it shrink? (0 = no, 1 = yes)
- **\`flex-basis\`** — Initial size before growing/shrinking

Shorthand: \`flex: grow shrink basis\`

\`\`\`css
.ticker { flex: 0 0 auto; }      /* Don't grow or shrink */
.price { flex: 1 1 auto; }       /* Take remaining space */
\`\`\`

Common patterns:
- \`flex: 1\` — Grow to fill space, shrink if needed
- \`flex: 0 0 auto\` — Fixed size
- \`flex: 1 0 200px\` — Start at 200px, grow if there's space

## flex-wrap

By default, flex items stay on one line. Use \`flex-wrap: wrap\` to allow wrapping:

\`\`\`css
.ticker-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
\`\`\`

## Hands-On: Flexbox Trading Layout

1. Make the nav a horizontal flex bar:

\`\`\`css
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid var(--border-color);
}
\`\`\`

2. Layout each ticker card with flex:

\`\`\`css
.ticker-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
}
.ticker { flex: 0 0 auto; font-weight: 600; }
.price { flex: 1 1 auto; text-align: right; }
\`\`\`

3. Make the ticker list a wrapped flex row:

\`\`\`css
.ticker-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
\`\`\`

4. Center the main content with flex:

\`\`\`css
main {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem;
}
\`\`\`

## Git Checkpoint

\`\`\`bash
git add styles.css index.html
git commit -m "Layout with flexbox: nav, ticker cards, main content"
\`\`\`

---

**Next up:** CSS Grid—two-dimensional layouts.
`;export{n as default};
