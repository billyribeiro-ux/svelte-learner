const n=`---
title: Forms and Inputs
---

## What Forms Do

Forms collect user input: text, numbers, choices, file uploads. When submitted, the data is sent to a server (or handled by JavaScript). Login forms, search bars, and portfolio calculators all use forms.

## The form Element

Every form wraps its inputs in a \`<form>\` tag. Key attributes:

- **action** — Where to send the data (URL or leave empty for client-side handling)
- **method** — \`GET\` (data in URL) or \`POST\` (data in request body)
- **name** — Optional identifier for the form

\`\`\`html
<form action="/submit" method="POST">
  <!-- inputs here -->
  <button type="submit">Submit</button>
</form>
\`\`\`

## Labels and the for Attribute

Always pair inputs with \`<label>\`. Use \`for\` on the label and \`id\` on the input so clicking the label focuses the input—better for accessibility and usability.

\`\`\`html
<label for="ticker">Stock Ticker</label>
<input type="text" id="ticker" name="ticker" />
\`\`\`

## Common Input Types

| Type | Purpose |
|------|---------|
| \`text\` | Single-line text |
| \`email\` | Email with basic validation |
| \`number\` | Numeric value (optional min, max, step) |
| \`password\` | Masked input |
| \`checkbox\` | On/off toggle |
| \`radio\` | One choice from a group |
| \`date\` | Date picker |
| \`range\` | Slider |

\`\`\`html
<label for="amount">Investment Amount ($)</label>
<input type="number" id="amount" name="amount" min="1" max="1000000" step="1" />

<label for="risk">Risk Tolerance</label>
<input type="range" id="risk" name="risk" min="1" max="10" value="5" />
\`\`\`

## Select and Option

Dropdowns for choosing from a list:

\`\`\`html
<label for="asset-type">Asset Type</label>
<select id="asset-type" name="asset-type">
  <option value="">Choose one...</option>
  <option value="stock">Stock</option>
  <option value="etf">ETF</option>
  <option value="bond">Bond</option>
</select>
\`\`\`

## Textarea

Multi-line text input:

\`\`\`html
<label for="notes">Trade Notes</label>
<textarea id="notes" name="notes" rows="4" cols="40" placeholder="Optional notes about this trade..."></textarea>
\`\`\`

## HTML5 Validation Attributes

- **required** — Field must be filled
- **min**, **max** — For number and date inputs
- **minlength**, **maxlength** — Character limits
- **pattern** — Regex for custom validation (e.g., ticker format)

\`\`\`html
<label for="email">Email (required)</label>
<input type="email" id="email" name="email" required />

<label for="ticker">Ticker (e.g., AAPL)</label>
<input type="text" id="ticker" name="ticker" pattern="[A-Z]{1,5}" placeholder="AAPL" />
\`\`\`

## Hands-On: Build a Trade Order Form

Create a new file \`trade-form.html\`:

\`\`\`bash
touch trade-form.html
\`\`\`

Add a simple order form:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Place Order</title>
  </head>
  <body>
    <header>
      <nav>
        <a href="index.html">Home</a>
        <a href="trade-form.html">Place Order</a>
      </nav>
    </header>

    <main>
      <h1>Place a Trade Order</h1>
      <form action="#" method="POST">
        <div>
          <label for="ticker">Symbol</label>
          <input type="text" id="ticker" name="ticker" placeholder="AAPL" required />
        </div>
        <div>
          <label for="quantity">Quantity</label>
          <input type="number" id="quantity" name="quantity" min="1" required />
        </div>
        <div>
          <label for="order-type">Order Type</label>
          <select id="order-type" name="order-type">
            <option value="market">Market</option>
            <option value="limit">Limit</option>
          </select>
        </div>
        <div>
          <label for="notes">Notes</label>
          <textarea id="notes" name="notes" rows="2" cols="40"></textarea>
        </div>
        <button type="submit">Submit Order</button>
      </form>
    </main>
  </body>
</html>
\`\`\`

Try submitting with empty fields—the browser will show validation messages. Fill in valid data and submit (the form won't actually send yet because \`action="#"\`).

## Git Checkpoint

\`\`\`bash
git add trade-form.html
git commit -m "Add trade order form with inputs, select, textarea, validation"
\`\`\`

---

**Next up:** Tables and media—displaying data and embedding video/audio.
`;export{n as default};
