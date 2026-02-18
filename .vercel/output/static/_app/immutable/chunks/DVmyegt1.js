const e=`---
title: The DOM
module: 3
order: 6
concepts:
  - querySelector and querySelectorAll
  - addEventListener
  - innerHTML and textContent
  - classList (add, remove, toggle)
---

## Key Concepts

- **DOM** — Document Object Model: the browser's representation of your HTML as a tree
- **querySelector** — Get one element by CSS selector
- **querySelectorAll** — Get a list of matching elements
- **addEventListener** — Respond to clicks, inputs, and other events
- **innerHTML/textContent** — Read or change element content
- **classList** — Add, remove, or toggle CSS classes

## Why the DOM Matters for Svelte Learners

**You'll never do this in Svelte**—Svelte updates the DOM for you based on your reactive state. But understanding the DOM helps you:
- **Debug** — When something doesn't update, you'll know what to inspect in DevTools
- **Bridge** — Svelte's reactivity is doing DOM updates behind the scenes; this lesson shows what that looks like manually
- **Integrate** — Some libraries (charts, maps) need direct DOM access; you'll know how that works

Before frameworks, we manipulated the page directly: update prices in the DOM, toggle "loading" states, handle button clicks. This lesson gives you that foundation.

## querySelector and querySelectorAll

\`\`\`javascript
const priceEl = document.querySelector("#price");        // First match
const allTickers = document.querySelectorAll(".ticker"); // NodeList

// CSS selectors
document.querySelector("button.submit");
document.querySelector("ul.watchlist li");
document.querySelector("[data-symbol='AAPL']");
\`\`\`

## Reading and Writing Content

\`\`\`javascript
const el = document.querySelector("#quote");

el.textContent;   // Plain text only (safer)
el.innerHTML;     // HTML (beware XSS if from user input)

el.textContent = "AAPL: $175.50";
el.innerHTML = "<strong>AAPL</strong>: $175.50";
\`\`\`

Use \`textContent\` when the content comes from users; \`innerHTML\` can expose you to XSS.

## classList — Add, Remove, Toggle Classes

\`\`\`javascript
const btn = document.querySelector("#submit-btn");

btn.classList.add("loading");
btn.classList.remove("loading");
btn.classList.toggle("active");   // Add if missing, remove if present
btn.classList.contains("loading"); // true or false
\`\`\`

## addEventListener — Respond to Events

\`\`\`javascript
const btn = document.querySelector("#add-to-watchlist");
btn.addEventListener("click", () => {
  console.log("Add to watchlist clicked");
});

const input = document.querySelector("#ticker");
input.addEventListener("input", (e) => {
  console.log("Typing:", e.target.value);
});

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    console.log("Submitted:", e.target.value);
  }
});
\`\`\`

## Hands-On: Interactive Watchlist

Create \`watchlist.html\`:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Watchlist</title>
    <style>
      .ticker { padding: 4px 8px; margin: 4px; background: #eee; display: inline-block; }
      .highlight { background: #ffc; }
    </style>
  </head>
  <body>
    <h1>My Watchlist</h1>
    <ul id="watchlist">
      <li class="ticker">AAPL</li>
      <li class="ticker">MSFT</li>
      <li class="ticker">GOOGL</li>
    </ul>
    <input type="text" id="new-ticker" placeholder="Add ticker (e.g. AMZN)" />
    <button id="add-btn">Add</button>
    <script src="watchlist.js"><\/script>
  </body>
</html>
\`\`\`

Create \`watchlist.js\`:

\`\`\`javascript
const list = document.querySelector("#watchlist");
const input = document.querySelector("#new-ticker");
const addBtn = document.querySelector("#add-btn");

addBtn.addEventListener("click", () => {
  const ticker = input.value.trim().toUpperCase();
  if (!ticker) return;
  const li = document.createElement("li");
  li.className = "ticker";
  li.textContent = ticker;
  list.appendChild(li);
  input.value = "";
});

list.addEventListener("click", (e) => {
  if (e.target.classList.contains("ticker")) {
    e.target.classList.toggle("highlight");
  }
});
\`\`\`

Test: add tickers, click to highlight. Open DevTools and inspect the DOM as you interact.

## Git Checkpoint

\`\`\`bash
git add watchlist.html watchlist.js
git commit -m "Add DOM: querySelector, addEventListener, classList, innerHTML"
\`\`\`

---

**Next up:** Async JavaScript—Promises, async/await, fetch, try/catch.
`;export{e as default};
