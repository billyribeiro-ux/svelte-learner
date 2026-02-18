const e=`---
title: Links and Images
---

## Anchor Tags

The \`<a>\` (anchor) tag creates hyperlinks. The \`href\` attribute is the destination—a URL or path to another page.

\`\`\`html
<a href="https://finance.yahoo.com">Yahoo Finance</a>
\`\`\`

Clicking takes the user to that URL. Links are underlined by default and change color when visited.

## Relative vs. Absolute URLs

- **Absolute** — Full URL including protocol and domain. Use for external sites.

\`\`\`html
<a href="https://www.investopedia.com">Investopedia</a>
\`\`\`

- **Relative** — Path from the current file. Use for pages in your own project.

\`\`\`html
<a href="about.html">About</a>
<a href="pages/portfolio.html">Portfolio</a>
<a href="../contact.html">Contact</a>
\`\`\`

## target="_blank" and Security

Opening links in a new tab:

\`\`\`html
<a href="https://example.com" target="_blank">Open in new tab</a>
\`\`\`

For external links, add \`rel="noopener noreferrer"\` to improve security when using \`target="_blank"\`:

\`\`\`html
<a href="https://example.com" target="_blank" rel="noopener noreferrer">Open in new tab</a>
\`\`\`

## Images with img

Images use the self-closing \`<img>\` tag. Two attributes are essential:

- **\`src\`** — Path or URL to the image file
- **\`alt\`** — Text description for accessibility and when the image fails to load

\`\`\`html
<img src="chart.png" alt="Line chart showing AAPL stock price over 6 months" />
\`\`\`

For external images:

\`\`\`html
<img src="https://example.com/logo.png" alt="Company logo" />
\`\`\`

## Image Best Practices

- Always include \`alt\`. Screen readers use it. Use empty \`alt=""\` only for purely decorative images.
- Keep file sizes reasonable. Compress images before uploading.
- Use relative paths for local images: \`src="images/chart.png"\` not \`src="file:///...\`.

## Hands-On: Add Links and an Image

1. Create an \`about.html\` page in the same folder as \`index.html\`:

\`\`\`bash
touch about.html
\`\`\`

2. Add minimal structure to \`about.html\`:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>About</title>
  </head>
  <body>
    <h1>About This Project</h1>
    <p><a href="index.html">Back to home</a></p>
  </body>
</html>
\`\`\`

3. In \`index.html\`, add a link to the about page and an external link:

\`\`\`html
<p><a href="about.html">Learn more about this project</a></p>
<p><a href="https://finance.yahoo.com" target="_blank" rel="noopener noreferrer">Check live prices on Yahoo Finance</a></p>
\`\`\`

4. If you have an image (e.g., in an \`images/\` folder), add it. Otherwise, use a placeholder:

\`\`\`html
<img src="https://via.placeholder.com/400x200?text=Chart+Placeholder" alt="Placeholder for stock chart" />
\`\`\`

5. Test: click the links and verify they work. Resize the browser to see how the image behaves.

## Git Checkpoint

\`\`\`bash
mkdir -p images
git add index.html about.html images
git commit -m "Add links between pages and image placeholder"
\`\`\`

---

**Next up:** Semantic HTML—structure that means something to browsers and assistive tech.
`;export{e as default};
