const n=`---
title: Semantic HTML
---

## Why Semantic HTML Matters

Semantic elements describe their **purpose**, not just their appearance. A \`<div>\` says "a block of stuff." A \`<header>\` says "this is the page header." Semantic HTML helps:

- **Accessibility** — Screen readers can navigate by landmarks (header, main, nav, footer)
- **SEO** — Search engines understand page structure better
- **Maintainability** — Other developers (and future you) know what each section does

## Core Semantic Elements

| Element | Purpose |
|---------|---------|
| \`<header>\` | Intro content: logo, site title, top navigation |
| \`<nav>\` | Navigation links (menus, breadcrumbs) |
| \`<main>\` | Primary content of the page. One per page. |
| \`<article>\` | Self-contained content (blog post, news item) |
| \`<section>\` | Thematic grouping of content |
| \`<aside>\` | Tangentially related content (sidebar, ads) |
| \`<footer>\` | Page or section footer: copyright, links |

## Typical Page Structure

\`\`\`html
<body>
  <header>
    <nav>
      <a href="index.html">Home</a>
      <a href="portfolio.html">Portfolio</a>
      <a href="about.html">About</a>
    </nav>
  </header>

  <main>
    <article>
      <h2>Market Update: S&P 500 Hits New High</h2>
      <p>Content here...</p>
    </article>
    <aside>
      <h3>Related Tickers</h3>
      <ul>
        <li>AAPL</li>
        <li>MSFT</li>
      </ul>
    </aside>
  </main>

  <footer>
    <p>&copy; 2025 Your Trading Site. Not financial advice.</p>
  </footer>
</body>
\`\`\`

## article vs. section

- **article** — Content that could stand alone (e.g., syndicated in an RSS feed). A news item, a blog post.
- **section** — A group of related content. Often has a heading.

\`\`\`html
<main>
  <article>
    <header>
      <h2>Earnings Report: Tesla Q4 2024</h2>
    </header>
    <section>
      <h3>Revenue</h3>
      <p>Revenue beat estimates...</p>
    </section>
    <section>
      <h3>Outlook</h3>
      <p>Guidance for next quarter...</p>
    </section>
  </article>
</main>
\`\`\`

## Hands-On: Refactor to Semantic Layout

Refactor your \`index.html\` to use semantic elements:

1. Wrap the top links in \`<header>\` and \`<nav>\`.
2. Wrap the main content in \`<main>\`.
3. Add an \`<aside>\` with "Quick Links" or "Popular Tickers."
4. Add a \`<footer>\` with a disclaimer like "This is not financial advice."

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Portfolio Overview</title>
  </head>
  <body>
    <header>
      <nav>
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="https://finance.yahoo.com" target="_blank" rel="noopener noreferrer">Yahoo Finance</a>
      </nav>
    </header>

    <main>
      <h1>Portfolio Overview</h1>
      <p>Welcome to your <strong>trading dashboard</strong>.</p>
      <!-- Your existing content -->
    </main>

    <aside>
      <h3>Popular Tickers</h3>
      <ul>
        <li>AAPL</li>
        <li>MSFT</li>
        <li>GOOGL</li>
      </ul>
    </aside>

    <footer>
      <p><small>Past performance does not guarantee future results. Not financial advice.</small></p>
    </footer>
  </body>
</html>
\`\`\`

Preview and use your browser's developer tools to inspect the structure. Screen reader users can jump between these landmarks.

## Git Checkpoint

\`\`\`bash
git add index.html
git commit -m "Refactor to semantic HTML: header, nav, main, aside, footer"
\`\`\`

---

**Next up:** Forms and inputs—collecting user data.
`;export{n as default};
