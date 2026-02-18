const n=`---
title: Transitions and Animation
---

## CSS Transitions

Transitions animate changes in property values over time. When a property changes (e.g. on \`:hover\`), the browser animates the change instead of jumping.

\`\`\`css
.button {
  background-color: #1a73e8;
  transition: background-color 0.3s ease;
}
.button:hover {
  background-color: #1557b0;
}
\`\`\`

Syntax: \`transition: property duration timing-function delay\`

\`\`\`css
/* Single property */
a { transition: color 0.2s ease; }

/* Multiple properties */
.card {
  transition: background-color 0.2s, border-color 0.2s, transform 0.2s;
}

/* Shorthand: all properties, 0.3s, ease, no delay */
.card { transition: all 0.3s ease; }
\`\`\`

Avoid \`transition: all\` when possible—it can cause performance issues. Prefer listing specific properties.

## Timing Functions

| Value | Effect |
|-------|--------|
| \`ease\` | Default, slow start and end |
| \`ease-in\` | Slow start |
| \`ease-out\` | Slow end |
| \`ease-in-out\` | Slow start and end |
| \`linear\` | Constant speed |
| \`cubic-bezier(a,b,c,d)\` | Custom curve |

## transform

\`transform\` moves, scales, or rotates elements without affecting layout (uses GPU, performs well):

| Function | Example |
|----------|---------|
| \`translate(x, y)\` | \`translate(10px, -5px)\` |
| \`scale(x, y)\` | \`scale(1.05)\` or \`scale(1.1, 1)\` |
| \`rotate(deg)\` | \`rotate(5deg)\` |
| \`rotateX\`, \`rotateY\` | 3D rotation |

\`\`\`css
.ticker-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
\`\`\`

## Hover Effects

Common patterns for interactive elements:

\`\`\`css
/* Link underline on hover */
a {
  text-decoration: none;
  transition: color 0.2s, text-decoration-color 0.2s;
}
a:hover { text-decoration: underline; }

/* Card lift effect */
.ticker-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.ticker-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.12);
}

/* Button color change */
button {
  background: var(--color-primary);
  transition: background 0.2s, opacity 0.2s;
}
button:hover { background: #1557b0; }
button:active { opacity: 0.9; }
\`\`\`

## @keyframes Animations

For multi-step or repeating animations, use \`@keyframes\`:

\`\`\`css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.price-update {
  animation: pulse 1s ease-in-out 2;
}
\`\`\`

Syntax: \`animation: name duration timing-function delay iteration-count\`

\`\`\`css
/* Flash when price updates */
@keyframes flash-green {
  0% { background-color: transparent; }
  50% { background-color: rgba(25, 135, 84, 0.3); }
  100% { background-color: transparent; }
}

.gain-update {
  animation: flash-green 0.6s ease-out;
}
\`\`\`

## Animation Properties

| Property | Purpose |
|----------|---------|
| \`animation-name\` | Keyframes name |
| \`animation-duration\` | How long (e.g. 1s) |
| \`animation-timing-function\` | ease, linear, etc. |
| \`animation-delay\` | Wait before starting |
| \`animation-iteration-count\` | Number or \`infinite\` |
| \`animation-fill-mode\` | \`forwards\` keeps end state |

## Reduced Motion (Accessibility)

Some users prefer minimal motion due to vestibular disorders or motion sensitivity. Respect their preference:

\`\`\`css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
\`\`\`

This makes animations nearly instant. The page still works; it just doesn't move. Add this to your global styles or at the top of your main stylesheet.

## Hands-On: Polished Trading UI

1. Add hover transitions to ticker cards:

\`\`\`css
.ticker-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s;
}
.ticker-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  border-color: var(--color-primary);
}
\`\`\`

2. Transition nav links:

\`\`\`css
nav a {
  transition: color 0.2s ease;
}
nav a:hover { color: var(--color-primary); }
\`\`\`

3. Add a subtle pulse for "live" prices (optional):

\`\`\`css
@keyframes live-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.85; }
}
.live-indicator {
  animation: live-pulse 2s ease-in-out infinite;
}
\`\`\`

4. Use \`transform\` and \`transition\` on buttons for feedback:

\`\`\`css
button {
  transition: transform 0.1s ease, background 0.2s;
}
button:hover { transform: scale(1.02); }
button:active { transform: scale(0.98); }
\`\`\`

5. Test: hover over cards and links, resize, and ensure animations feel smooth.

## Git Checkpoint

\`\`\`bash
git add styles.css index.html
git commit -m "Add transitions and animations: hover effects, transforms"
\`\`\`

---

**Next up:** Module 3—JavaScript fundamentals for Svelte.
`;export{n as default};
