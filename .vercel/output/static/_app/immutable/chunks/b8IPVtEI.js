const e=`---
title: Your First HTML Page
---

## What HTML Is

**HTML** (HyperText Markup Language) is the skeleton of every web page. It tells the browser what content exists and how it's structured—headings, paragraphs, links, images, forms. The browser turns that structure into the page you see.

Think of it like a blueprint: HTML describes the structure; CSS and JavaScript will later add styling and behavior.

## Document Structure

Every valid HTML page has a predictable shape:

1. **DOCTYPE** — Tells the browser "this is HTML5"
2. **html** — Wraps everything
3. **head** — Metadata (title, charset, links to CSS). Not visible on the page.
4. **body** — The visible content

## The Five Essential Tags

| Tag | Purpose |
|-----|---------|
| \`<!DOCTYPE html>\` | Declares HTML5 |
| \`<html lang="en">\` | Root element, \`lang\` helps accessibility |
| \`<head>\` | Page metadata |
| \`<body>\` | Visible content |
| \`<title>\` | Browser tab / bookmark text (lives in head) |

## Hands-On: Create Your First index.html

1. In your course workspace, create a new file named \`index.html\`:

\`\`\`bash
touch index.html
\`\`\`

2. Open it in VS Code and add this minimal structure:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is my first HTML page.</p>
  </body>
</html>
\`\`\`

3. Save the file and open it in your browser. You can double-click the file or drag it into a browser window.

**What you'll see:** A white page with "Hello, World!" as a large heading and "This is my first HTML page." as a paragraph below it. The browser tab will show "My First Page."

## The meta Tags

- **charset="UTF-8"** — Ensures letters, numbers, and symbols (including emoji) display correctly.
- **viewport** — Tells mobile browsers how to scale the page. Essential for responsive design.

## Indentation and Structure

Indenting nested elements makes code readable. Child elements are usually indented 2 spaces inside their parent. The browser doesn't care about whitespace, but humans do.

## Git Checkpoint

Save your progress:

\`\`\`bash
git add index.html
git commit -m "Add first HTML page with basic structure"
\`\`\`

---

**Next up:** Text and content elements—headings, paragraphs, lists, and more.
`;export{e as default};
