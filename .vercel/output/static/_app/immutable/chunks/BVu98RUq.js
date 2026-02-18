const t=`---
title: Tables and Media
---

## When to Use Tables

Tables are for **tabular data**—rows and columns that relate to each other. Stock quotes, watchlists, and portfolio positions fit tables. Avoid tables for layout; use CSS instead.

## Table Structure

- **\`<table>\`** — Container
- **\`<thead>\`** — Header row(s)
- **\`<tbody>\`** — Body rows
- **\`<tr>\`** — Table row
- **\`<th>\`** — Header cell
- **\`<td>\`** — Data cell

\`\`\`html
<table>
  <thead>
    <tr>
      <th>Symbol</th>
      <th>Price</th>
      <th>Change</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>AAPL</td>
      <td>$185.32</td>
      <td>+1.2%</td>
    </tr>
    <tr>
      <td>MSFT</td>
      <td>$412.50</td>
      <td>-0.3%</td>
    </tr>
  </tbody>
</table>
\`\`\`

## Scope for th

Use \`scope="col"\` or \`scope="row"\` so screen readers know which cells a header describes:

\`\`\`html
<thead>
  <tr>
    <th scope="col">Symbol</th>
    <th scope="col">Price</th>
  </tr>
</thead>
\`\`\`

## Caption

Add a \`<caption>\` inside the table to describe it:

\`\`\`html
<table>
  <caption>Watchlist - Live prices as of market close</caption>
  <thead>...</thead>
  <tbody>...</tbody>
</table>
\`\`\`

## Video and Audio

**Video:**

\`\`\`html
<video controls width="640" height="360">
  <source src="tutorial.mp4" type="video/mp4" />
  <source src="tutorial.webm" type="video/webm" />
  Your browser does not support the video tag.
</video>
\`\`\`

- **controls** — Play, pause, volume, fullscreen
- **autoplay** — Starts automatically (use sparingly; many browsers block it)
- **loop** — Restarts when finished
- **muted** — Muted (needed for autoplay in many browsers)

**Audio:**

\`\`\`html
<audio controls>
  <source src="earnings-call.mp3" type="audio/mpeg" />
  Your browser does not support the audio element.
</audio>
\`\`\`

Provide fallback text inside \`<video>\` and \`<audio>\` for unsupported browsers.

## iframe for Embedding

iframes embed another page or resource (e.g., a chart, a map) inside yours:

\`\`\`html
<iframe
  src="https://www.example.com/embed/chart"
  title="Interactive stock chart"
  width="600"
  height="400"
></iframe>
\`\`\`

Always include a **title** for accessibility. Be cautious embedding untrusted sites—they can run scripts in your page.

## Hands-On: Watchlist Table and Embedded Content

1. Create \`watchlist.html\`:

\`\`\`bash
touch watchlist.html
\`\`\`

2. Add a watchlist table and an embedded YouTube video (or placeholder):

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Watchlist</title>
  </head>
  <body>
    <header>
      <nav>
        <a href="index.html">Home</a>
        <a href="watchlist.html">Watchlist</a>
      </nav>
    </header>

    <main>
      <h1>My Watchlist</h1>
      <table>
        <caption>Stock prices — sample data</caption>
        <thead>
          <tr>
            <th scope="col">Symbol</th>
            <th scope="col">Price</th>
            <th scope="col">Change</th>
            <th scope="col">Volume</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>AAPL</td>
            <td>$185.32</td>
            <td>+1.2%</td>
            <td>52.1M</td>
          </tr>
          <tr>
            <td>MSFT</td>
            <td>$412.50</td>
            <td>-0.3%</td>
            <td>18.4M</td>
          </tr>
          <tr>
            <td>GOOGL</td>
            <td>$178.20</td>
            <td>+0.8%</td>
            <td>22.3M</td>
          </tr>
        </tbody>
      </table>

      <h2>Market Overview Video</h2>
      <iframe
        src="https://www.youtube.com/embed/2vGjH-w4N20"
        title="Sample embedded video"
        width="560"
        height="315"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </main>
  </body>
</html>
\`\`\`

3. Update \`index.html\` nav to include a link to the watchlist.
4. Preview the table and embedded content. Test with a screen reader if possible to hear how the table structure is announced.

## Git Checkpoint

\`\`\`bash
git add watchlist.html index.html
git commit -m "Add watchlist table with semantic structure and embedded video"
\`\`\`

---

**Module 1 complete!** You've built a multi-page HTML project with structure, links, images, forms, tables, and media. Next: Module 2 will introduce CSS for styling.
`;export{t as default};
