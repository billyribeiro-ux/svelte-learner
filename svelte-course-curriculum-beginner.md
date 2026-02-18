# Svelte 5 / SvelteKit Course — Beginner Phase Master Curriculum

> **Scope**: Module 0 (never coded before) → Project 1 completion (deployable marketing site)
> **Target Audience**: Absolute beginners who have never written a line of code
> **End Goal**: Student can build and deploy a professional, SEO-optimized marketing site with Svelte 5 / SvelteKit
> **Tech Stack**: SvelteKit 5, Svelte 5 (runes), TypeScript (strict mode), pnpm, GSAP, Vercel/Cloudflare
> **Future Phases**: Intermediate (SaaS with auth/payments/database) and Advanced (real-time trading room) phases exist but are out of scope for this document

---

## Platform Technical Requirements

The course platform itself is a SvelteKit 5 application with these features:

- **Lesson Renderer**: Markdown-based content with syntax-highlighted code blocks, copy-to-clipboard buttons, and inline terminal command blocks
- **Progress Tracking**: Per-lesson, per-module completion state (localStorage initially, database later)
- **Navigation**: Sidebar with module/lesson tree, next/previous lesson buttons, breadcrumbs
- **Code Blocks**: Syntax highlighting (Shiki or Prism), filename labels, copy button, diff highlighting for "change this line" instructions
- **Terminal Blocks**: Distinct visual style for terminal commands vs code, with copy button
- **File Tree Displays**: Visual file/folder structure diagrams for project organization
- **Responsive Design**: Works on mobile, tablet, desktop
- **Dark/Light Mode**: Toggle with system preference detection
- **Search**: Full-text search across all lessons (Phase 2 — not required for initial build)

---

## Pedagogical Principles

1. **Teach thinking, not just typing** — Every concept includes "why" before "how"
2. **Break things on purpose** — Intentional error exercises in every section so students learn debugging
3. **Git from day one** — Every section includes git workflow (commit messages, branching, etc.)
4. **Real-world context** — Examples use trading/finance domain (Billy's audience)
5. **Progressive complexity** — Each lesson builds exactly on what came before, no leaps
6. **Copy-paste friendly** — Every code block is complete and runnable, never partial snippets
7. **Terminal commands explicit** — Every CLI interaction spelled out with expected output shown
8. **No assumed knowledge** — If a concept hasn't been taught yet, it doesn't appear without explanation

---

## Module 0: Before You Write Code

**Goal**: Student understands what programming is, how the web works, has their development environment ready, and can navigate their computer like a developer.

### 0.1 — What Is Programming?

**Concepts covered:**
- Programming as giving precise instructions to a computer
- Why computers need exact syntax (the "peanut butter sandwich" analogy — try giving vague instructions)
- What a programming language is and why there are many
- What we're building in this course and why Svelte
- The difference between "frontend" (what users see) and "backend" (server logic)
- Brief overview of the course journey: foundations → framework → real project

**No code in this lesson.** Pure conceptual foundation.

### 0.2 — How the Web Works

**Concepts covered:**
- What happens when you type a URL and hit Enter (DNS → IP → HTTP request → server → response → browser renders)
- Client vs. server — the two computers talking to each other
- What a browser actually does (renders HTML, applies CSS, executes JavaScript)
- What HTML, CSS, and JavaScript each do (structure, style, behavior — the house analogy: HTML is the walls/rooms, CSS is the paint/furniture, JS is the electricity/plumbing)
- Static vs. dynamic websites
- What an API is (restaurant analogy: you order from the menu, kitchen makes it, waiter brings it back)
- HTTP verbs at a high level: GET (read), POST (send/create) — just awareness, not depth

**No code in this lesson.** Diagrams and analogies.

### 0.3 — Setting Up Your Development Environment

**Concepts covered:**
- What VS Code is and why developers use it (not Word, not Notepad)
- Installing VS Code (step-by-step with screenshots for Mac and Windows)
- Essential VS Code extensions to install:
  - Svelte for VS Code
  - Prettier
  - Error Lens
  - GitLens
  - Auto Rename Tag
- VS Code settings to configure (format on save, default formatter, tab size)
- What a terminal/command line is and why developers use it
- Opening the integrated terminal in VS Code
- Terminal basics:
  - `pwd` — where am I?
  - `ls` / `dir` — what's in this folder?
  - `cd` — move to a folder
  - `cd ..` — go up one level
  - `mkdir` — create a folder
  - `touch` / `New-Item` — create a file
  - `clear` — clean the screen
  - Tab completion — the developer's best friend
  - Up arrow — repeat last command
- What PATH is and why it matters (analogy: your computer's phone book for programs)
- Installing Node.js (LTS version, step-by-step)
  - Verifying: `node --version` and `npm --version`
- Installing pnpm globally: `npm install -g pnpm`
  - Verifying: `pnpm --version`
- Installing Git
  - Verifying: `git --version`
  - Initial config: `git config --global user.name` and `git config --global user.email`
- Creating a course workspace folder

**Hands-on**: Student creates their workspace folder, navigates to it via terminal, creates a test file, verifies all tools are installed.

**Intentional break exercise**: Run a command that doesn't exist. Read the error message. Understand what "command not found" means.

### 0.4 — How to Think Like a Developer

**Concepts covered:**
- Variables as labeled boxes (you put something in, give it a name, use the name later)
- Data types as kinds of things that go in boxes (numbers, text, true/false, lists)
- Functions as reusable recipes (input ingredients → follow steps → output result)
- Conditionals as decision-making (if this, then that, otherwise something else)
- Loops as repetition (do this thing for every item in the list)
- Data flow: input → processing → output (a program is just this, over and over)
- Breaking problems into steps (pseudocode — writing out logic in plain English before coding)

**Exercise**: Write pseudocode (plain English) for:
1. Making a cup of coffee
2. Calculating a stock's percentage change
3. Deciding what to wear based on weather

**No actual code yet.** Pure mental model building.

### 0.5 — Git Fundamentals

**Concepts covered:**
- What version control is (save points in a video game)
- Why every professional uses Git
- Repository = project folder that Git tracks
- The three states: working directory → staging area → committed
- `git init` — start tracking a project
- `git status` — what's changed?
- `git add` — stage changes (put items on the conveyor belt)
- `git commit -m "message"` — save a snapshot (press the save button)
- `git log` — view history
- `git diff` — see what changed
- Writing good commit messages (imperative mood: "Add header component" not "Added header component")
- `.gitignore` — files Git should ignore (node_modules, .env, etc.)
- **Not yet**: branching, merging, remotes (those come later when needed)

**Hands-on**: Student creates a repo, adds files, makes commits, views log, writes proper commit messages.

**Intentional break exercise**: Try to commit with no staged files. Read the error. Understand what it means.

### 0.6 — Reading Errors Like a Developer

**Concepts covered:**
- Errors are normal — they're how you learn, not signs of failure
- Anatomy of an error message: type, message, location (file + line number), stack trace
- Common error patterns:
  - "X is not defined" — you used a name that doesn't exist
  - "Unexpected token" — syntax mistake
  - "Cannot read property of undefined/null" — trying to use something that doesn't exist
  - "Module not found" — wrong file path or missing install
  - "Command not found" — tool not installed or not in PATH
- How to Google an error (copy the error message, remove file-specific paths, add the language/framework name)
- How to read documentation (official docs > Stack Overflow > blog posts > AI)
- When to ask for help and how to ask good questions

**Exercise**: Given 5 error messages, student identifies:
1. What type of error it is
2. What file and line it's on
3. What they think went wrong
4. What they would search for

---

## Module 1: HTML — The Structure of the Web

**Goal**: Student can write semantic HTML from scratch and understands document structure.

### 1.1 — Your First HTML Page

**Concepts covered:**
- What HTML is (HyperText Markup Language — instructions for the browser)
- Tags, elements, and attributes
- The anatomy of an HTML element: `<tag attribute="value">content</tag>`
- Self-closing tags: `<img />`, `<br />`, `<hr />`, `<input />`
- The required document structure: `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`
- `<head>` — metadata the user doesn't see (title, charset, viewport)
- `<body>` — content the user sees
- Creating an HTML file and opening it in the browser
- Live Server extension for auto-refresh

**Hands-on**: Create `index.html` with proper structure, a title, and a heading. Open in browser.

**Git checkpoint**: `git init`, `git add .`, `git commit -m "Add initial HTML page"`

### 1.2 — Text and Content Elements

**Concepts covered:**
- Headings: `<h1>` through `<h6>` (hierarchy matters — there should only be one `<h1>`)
- Paragraphs: `<p>`
- Line breaks: `<br />`
- Horizontal rules: `<hr />`
- Bold: `<strong>` (semantic — important) vs `<b>` (visual only)
- Italic: `<em>` (semantic — emphasis) vs `<i>` (visual only)
- Lists: `<ul>`, `<ol>`, `<li>`
- Nested lists
- Blockquotes: `<blockquote>`
- Preformatted text: `<pre>`, `<code>`
- Semantic meaning: why `<strong>` is better than `<b>` (accessibility + SEO)

**Hands-on**: Build a "Stock Market Glossary" page with headings, definitions, lists of terms.

**Git checkpoint**: Commit with descriptive message.

### 1.3 — Links and Images

**Concepts covered:**
- Anchor tags: `<a href="url">text</a>`
- Absolute vs. relative URLs
- Opening links in new tabs: `target="_blank"` with `rel="noopener noreferrer"` (and why)
- Internal page links with IDs: `<a href="#section">`
- Images: `<img src="path" alt="description" />`
- Why `alt` text matters (accessibility, SEO, broken images)
- Image formats: jpg (photos), png (transparency), svg (icons/logos), webp (modern optimized)
- Relative file paths: `./`, `../`, folder/file
- Figure and figcaption: `<figure>`, `<figcaption>`

**Hands-on**: Add navigation links and images to the glossary page. Create a second page and link between them.

**Git checkpoint**: Commit.

### 1.4 — Semantic HTML and Page Structure

**Concepts covered:**
- What "semantic" means (tags that describe their purpose, not just their appearance)
- The problem with `<div>` soup
- Structural semantic elements:
  - `<header>` — top of page or section
  - `<nav>` — navigation links
  - `<main>` — primary content (only one per page)
  - `<article>` — self-contained content
  - `<section>` — thematic grouping
  - `<aside>` — sidebar/related content
  - `<footer>` — bottom of page or section
- Why semantics matter: accessibility (screen readers), SEO (Google understands your page), maintainability (developers understand your code)
- Common page layout pattern: header → nav → main (with sections) → footer

**Hands-on**: Refactor the glossary page using semantic elements. Build a "Trading Indicators" page with proper semantic structure.

**Git checkpoint**: Commit.

### 1.5 — Forms and Inputs

**Concepts covered:**
- `<form>` element and why it exists
- Common input types: `text`, `email`, `password`, `number`, `tel`, `url`, `date`, `checkbox`, `radio`, `range`, `color`
- `<label>` and `for` attribute (accessibility — clicking label focuses input)
- `<select>` and `<option>` for dropdowns
- `<textarea>` for multi-line text
- `<button>` types: `submit`, `button`, `reset`
- Required attribute and basic HTML validation
- `placeholder` vs `label` (placeholder is not a substitute for label)
- `name` attribute — how form data gets sent
- Fieldset and legend for grouping related inputs
- Form structure best practices

**Hands-on**: Build a "Contact Us" form and a "Newsletter Signup" form for the trading site.

**Git checkpoint**: Commit.

### 1.6 — Tables and Media

**Concepts covered:**
- Tables: `<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`
- When to use tables (tabular data) vs when not to (layout)
- `<caption>` for table titles
- colspan and rowspan
- `<video>` and `<audio>` elements (basic awareness)
- `<iframe>` — embedding external content (YouTube, TradingView widgets)
- Accessibility for tables: scope attribute on `<th>`

**Hands-on**: Build a stock comparison table (price, volume, change%, etc.) and embed a TradingView widget.

**Git checkpoint**: Commit.

---

## Module 2: CSS — Making Things Look Good

**Goal**: Student can style web pages professionally using modern CSS including Flexbox and Grid.

### 2.1 — CSS Fundamentals

**Concepts covered:**
- What CSS is and how it connects to HTML
- Three ways to add CSS: inline (bad), `<style>` tag (ok for learning), external stylesheet (correct)
- CSS syntax: `selector { property: value; }`
- Selectors: element, class (`.name`), ID (`#name`), universal (`*`)
- Why classes are preferred over IDs for styling
- Color values: named, hex (`#FF0000`), rgb, rgba, hsl, hsla
- Typography: `font-family`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-align`, `text-decoration`, `text-transform`
- Web-safe fonts and Google Fonts
- CSS units: `px`, `em`, `rem`, `%`, `vw`, `vh` — when to use each
- Why `rem` is preferred for most sizing

**Hands-on**: Style the trading glossary page — add fonts, colors, and basic typography.

**Git checkpoint**: Commit.

### 2.2 — The Box Model and Spacing

**Concepts covered:**
- Every element is a box: content → padding → border → margin
- `box-sizing: border-box` — why you always want this (and how to set it globally)
- Padding vs margin (inside the border vs outside)
- Margin collapse — what it is and when it happens
- Border properties: width, style, color, radius
- `width`, `height`, `max-width`, `min-height`
- `display`: `block`, `inline`, `inline-block`, `none`
- The difference between block and inline elements
- `overflow`: `hidden`, `scroll`, `auto`

**Hands-on**: Create styled card components for trading indicators (border, padding, rounded corners, shadows).

**Git checkpoint**: Commit.

### 2.3 — Selectors, Specificity, and the Cascade

**Concepts covered:**
- Combinators: descendant (space), child (`>`), adjacent sibling (`+`), general sibling (`~`)
- Pseudo-classes: `:hover`, `:focus`, `:active`, `:first-child`, `:last-child`, `:nth-child()`
- Pseudo-elements: `::before`, `::after`, `::placeholder`
- Specificity: inline > ID > class > element (the scoring system)
- The cascade: later rules win when specificity is equal
- Inheritance: some properties pass down to children (font, color) and some don't (margin, padding)
- `!important` — what it does and why to avoid it
- CSS custom properties (variables): `--primary-color: #2563eb;` and `var(--primary-color)`

**Hands-on**: Create a design system with CSS variables for colors, spacing, and fonts. Apply it to the trading site.

**Git checkpoint**: Commit.

### 2.4 — Flexbox Layout

**Concepts covered:**
- What Flexbox solves (one-dimensional layout — rows or columns)
- `display: flex` — creating a flex container
- Main axis vs cross axis
- Container properties:
  - `flex-direction`: row, column, row-reverse, column-reverse
  - `justify-content`: flex-start, center, flex-end, space-between, space-around, space-evenly
  - `align-items`: stretch, center, flex-start, flex-end, baseline
  - `flex-wrap`: nowrap, wrap
  - `gap`: spacing between items
- Item properties:
  - `flex-grow`, `flex-shrink`, `flex-basis`
  - `flex` shorthand: `flex: 1` means `flex: 1 1 0%`
  - `align-self`: override alignment for one item
  - `order`: reorder items visually
- Common patterns: centering, navigation bar, card row, holy grail layout

**Hands-on**: Build the navigation header and an indicator cards grid using Flexbox.

**Git checkpoint**: Commit.

### 2.5 — CSS Grid Layout

**Concepts covered:**
- What Grid solves (two-dimensional layout — rows AND columns)
- `display: grid` — creating a grid container
- Defining columns and rows: `grid-template-columns`, `grid-template-rows`
- The `fr` unit (fractional)
- `repeat()` function: `repeat(3, 1fr)`
- `gap`, `row-gap`, `column-gap`
- Placing items: `grid-column`, `grid-row`, `span`
- Grid areas: `grid-template-areas` for named layouts
- `auto-fill` vs `auto-fit` with `minmax()` for responsive grids
- When to use Flexbox vs Grid (Flexbox: one direction; Grid: two directions; both: together)

**Hands-on**: Build a pricing section and a features grid for the trading indicators site.

**Git checkpoint**: Commit.

### 2.6 — Responsive Design

**Concepts covered:**
- What responsive design means (one site, works everywhere)
- The viewport meta tag (already in our HTML from 1.1)
- Mobile-first design philosophy — start small, add complexity for larger screens
- Media queries: `@media (min-width: 768px) { ... }`
- Common breakpoints: 480px (small phone), 640px (large phone), 768px (tablet), 1024px (laptop), 1280px (desktop)
- Responsive images: `max-width: 100%`
- Responsive typography with `clamp()`: `font-size: clamp(1rem, 2vw, 1.5rem)`
- Responsive spacing patterns
- Testing responsive design: browser DevTools device toolbar
- Container queries (brief awareness — modern CSS feature)

**Hands-on**: Make the entire trading indicators site responsive — looks great on phone, tablet, and desktop.

**Git checkpoint**: Commit.

### 2.7 — Transitions and Basic Animation

**Concepts covered:**
- CSS transitions: `transition: property duration easing delay`
- Common easing functions: `ease`, `ease-in`, `ease-out`, `ease-in-out`, `cubic-bezier()`
- What to transition: `opacity`, `transform`, `color`, `background-color`, `box-shadow`
- What NOT to transition: `width`, `height`, `top`, `left` (use `transform` instead for performance)
- `transform`: `translate()`, `scale()`, `rotate()`
- Hover effects: button hover states, card hover lifts
- `@keyframes` animations: defining steps
- `animation` property: name, duration, timing, iteration
- Performance: `will-change`, GPU-accelerated properties (`transform`, `opacity`)
- Reduced motion: `@media (prefers-reduced-motion: reduce)` — accessibility

**Hands-on**: Add hover effects to buttons and cards, smooth navigation transitions, a subtle loading animation.

**Git checkpoint**: Commit.

---

## Module 3: JavaScript — Making Things Interactive

**Goal**: Student understands JavaScript fundamentals and can write interactive logic.

### 3.1 — JavaScript Basics

**Concepts covered:**
- What JavaScript does in the browser (makes things interactive)
- The browser console: opening it, using it as a playground
- `console.log()` — your first debugging tool
- Variables: `let` (can change), `const` (can't reassign), and why `var` is dead
- Data types: `string`, `number`, `boolean`, `null`, `undefined`
- `typeof` operator
- String basics: template literals (backticks), concatenation, `.length`, `.toUpperCase()`, `.toLowerCase()`, `.includes()`, `.trim()`
- Number basics: arithmetic operators, `Math.round()`, `Math.floor()`, `Math.ceil()`, `Math.random()`, `toFixed()`
- Type coercion: why `"5" + 3` is `"53"` and `"5" - 3` is `2` (and why this matters)
- Strict equality `===` vs loose equality `==` (always use `===`)

**Hands-on**: Practice in the browser console. Calculate stock percentage changes, format prices, build a simple P&L calculator.

**Git checkpoint**: Commit.

### 3.2 — Control Flow

**Concepts covered:**
- `if`, `else if`, `else` statements
- Comparison operators: `===`, `!==`, `<`, `>`, `<=`, `>=`
- Logical operators: `&&` (and), `||` (or), `!` (not)
- Truthy and falsy values (0, `""`, `null`, `undefined`, `NaN`, `false` are falsy — everything else is truthy)
- Ternary operator: `condition ? valueIfTrue : valueIfFalse`
- `switch` statement (brief — less common in modern JS)
- Nullish coalescing: `??` (use default if null/undefined)
- Optional chaining: `?.` (safely access nested properties)

**Hands-on**: Build a trade signal classifier — given a stock's data (price, volume, moving averages), output "BUY", "SELL", or "HOLD" with reasoning.

**Git checkpoint**: Commit.

### 3.3 — Functions

**Concepts covered:**
- What functions are (reusable blocks of code)
- Function declarations: `function name(params) { ... }`
- Function expressions: `const name = function(params) { ... }`
- Arrow functions: `const name = (params) => { ... }` and when to use them
- Parameters vs arguments
- Return values — functions produce output
- Default parameters: `function greet(name = "Trader") { ... }`
- Scope: global vs function vs block scope
- Closures — a function that remembers its surrounding variables (practical example, not theoretical)
- Pure functions: same input always gives same output, no side effects (and why this matters)
- Functions as first-class citizens — passing functions to other functions

**Hands-on**: Write functions for: calculating position size given account balance and risk percentage, formatting currency, calculating profit/loss.

**Git checkpoint**: Commit.

### 3.4 — Arrays

**Concepts covered:**
- What arrays are (ordered lists of things)
- Creating arrays: `[]`, `Array.from()`, spread operator `[...arr]`
- Accessing items: index (`arr[0]`), `.length`, `.at(-1)` for last item
- Mutating methods: `.push()`, `.pop()`, `.shift()`, `.unshift()`, `.splice()`
- Non-mutating methods (return new arrays):
  - `.map()` — transform every item
  - `.filter()` — keep items that pass a test
  - `.find()` — find first match
  - `.findIndex()` — find index of first match
  - `.some()` — does any item pass the test?
  - `.every()` — do all items pass the test?
  - `.reduce()` — accumulate a single value
  - `.sort()` — order items (with comparison function)
  - `.slice()` — get a portion
  - `.includes()` — does the array contain this?
  - `.flat()` — flatten nested arrays
- Chaining methods: `arr.filter(...).map(...).sort(...)`
- Destructuring: `const [first, second, ...rest] = arr`
- Spread operator: `[...arr1, ...arr2]`
- `for...of` loops

**Hands-on**: Given an array of stock data objects, filter winners, sort by gain, calculate total portfolio value, find the best performer.

**Git checkpoint**: Commit.

### 3.5 — Objects

**Concepts covered:**
- What objects are (collections of key-value pairs)
- Creating objects: `{}`, property access with `.` and `[]`
- Adding, updating, deleting properties
- Methods — functions as object values
- `this` keyword (brief — in the context of objects, not classes)
- Object destructuring: `const { name, price } = stock`
- Spread operator: `{ ...obj, newProp: value }`
- Computed property names: `{ [dynamicKey]: value }`
- `Object.keys()`, `Object.values()`, `Object.entries()`
- `Object.freeze()` and `Object.assign()` (brief)
- Nested objects and safe access with optional chaining
- JSON: `JSON.stringify()` and `JSON.parse()` — the universal data format

**Hands-on**: Build a stock portfolio object with methods for adding positions, calculating total value, finding allocations by sector.

**Git checkpoint**: Commit.

### 3.6 — The DOM (Document Object Model)

**Concepts covered:**
- What the DOM is (browser's representation of the HTML as a tree of objects)
- Why we teach this even though Svelte handles it for us (understanding what's happening under the hood)
- Selecting elements: `document.querySelector()`, `document.querySelectorAll()`
- Reading content: `.textContent`, `.innerHTML`, `.value`
- Changing content: setting `.textContent`, `.innerHTML`
- Changing styles: `.style.property`, `.classList.add()`, `.remove()`, `.toggle()`
- Changing attributes: `.setAttribute()`, `.getAttribute()`, `.removeAttribute()`
- Creating elements: `document.createElement()`, `.appendChild()`, `.insertBefore()`
- Removing elements: `.remove()`, `.removeChild()`
- Event listeners: `.addEventListener()`, common events (click, submit, input, keydown, mouseenter, mouseleave)
- Event object: `event.target`, `event.preventDefault()`, `event.stopPropagation()`
- Event delegation — putting one listener on a parent instead of many on children

**Hands-on**: Build an interactive stock watchlist with vanilla JS — add stocks, remove stocks, sort by price, highlight gainers/losers. This is the last time we do DOM manipulation manually — Svelte takes over from here.

**Git checkpoint**: Commit.

### 3.7 — Asynchronous JavaScript

**Concepts covered:**
- Why async matters (network requests take time, can't freeze the page)
- Callbacks — the old way (and why it gets messy)
- Promises — the better way: `.then()`, `.catch()`, `.finally()`
- `async/await` — the modern way (syntactic sugar over promises)
- `try/catch` for error handling with async/await
- `fetch()` — making HTTP requests
  - GET requests: `const res = await fetch(url)`
  - Parsing JSON: `const data = await res.json()`
  - POST requests with body and headers
  - Checking `res.ok` for errors
- Working with APIs: what an API response looks like (JSON)
- `Promise.all()` — running multiple requests in parallel
- Loading states: showing a spinner while data loads
- Error states: showing an error message when requests fail

**Hands-on**: Fetch real stock data from a free API (Alpha Vantage free tier or similar), display it on the page, handle loading and error states.

**Git checkpoint**: Commit.

### 3.8 — Modern JavaScript Patterns

**Concepts covered:**
- ES Modules: `import` / `export` — organizing code across files
  - Named exports: `export const fn = ...` → `import { fn } from './file'`
  - Default exports: `export default fn` → `import fn from './file'`
- Destructuring in function parameters
- Rest parameters: `function sum(...numbers) { ... }`
- `Map` and `Set` (brief — when they're better than objects/arrays)
- Error handling patterns: custom error messages, graceful degradation
- Immutability patterns: never mutating originals, always creating new copies
- Short-circuit evaluation patterns

**Hands-on**: Refactor the stock watchlist into ES modules — separate files for data, rendering, and utilities.

**Git checkpoint**: Commit.

---

## Module 4: TypeScript — JavaScript with Guardrails

**Goal**: Student understands why TypeScript exists and can use basic to intermediate type features.

> **Teaching philosophy**: We introduce TypeScript AFTER students have felt the pain of JavaScript's lack of types. They've seen `undefined is not a function`, they've passed wrong arguments, they've had typos in property names. Now they'll understand WHY TypeScript exists.

### 4.1 — Why TypeScript?

**Concepts covered:**
- The problems TypeScript solves (with examples from their JavaScript work)
- What TypeScript is (JavaScript + types → compiles to JavaScript)
- TypeScript doesn't run in the browser — it compiles to JS
- How to think about types (a contract that says "this function takes a string and returns a number")
- Setting up TypeScript: `pnpm add -D typescript`, `tsconfig.json`
- `tsc` compiler basics
- VS Code TypeScript support — errors appear as you type

**Hands-on**: Take one of their JavaScript files and rename it to `.ts`. Watch the errors appear. Fix them.

**Git checkpoint**: Commit.

### 4.2 — Basic Types and Type Annotations

**Concepts covered:**
- Primitive types: `string`, `number`, `boolean`, `null`, `undefined`
- Type annotations on variables: `let price: number = 150.25`
- Type annotations on function parameters and return types
- Type inference — TypeScript figures out the type when you assign a value
- When to annotate vs when to let TypeScript infer (annotate function params and returns, let TS infer local variables)
- Arrays: `string[]`, `number[]`, `Array<string>`
- Union types: `string | number`, `"buy" | "sell" | "hold"` (literal types)
- `any` — the escape hatch (and why to avoid it)
- `unknown` — the safe escape hatch (must check type before using)
- `void` — function returns nothing
- `never` — function never returns (throws error, infinite loop)

**Hands-on**: Type-annotate the stock utility functions from Module 3.

**Git checkpoint**: Commit.

### 4.3 — Interfaces and Type Aliases

**Concepts covered:**
- `type` aliases: `type Price = number`
- `interface` for object shapes: `interface Stock { symbol: string; price: number; }`
- Optional properties: `volume?: number`
- Readonly properties: `readonly symbol: string`
- Extending interfaces: `interface DetailedStock extends Stock { ... }`
- Intersection types: `type FullStock = Stock & TechnicalData`
- When to use `interface` vs `type` (interface for object shapes, type for unions/primitives/utility types)
- Index signatures: `[key: string]: number` for dynamic keys
- Discriminated unions: `type Trade = { type: "buy"; ... } | { type: "sell"; ... }`

**Hands-on**: Create a complete type system for a trading portfolio: Stock, Position, Trade, Portfolio interfaces with proper typing.

**Git checkpoint**: Commit.

### 4.4 — Generics and Utility Types

**Concepts covered:**
- What generics solve (functions that work with multiple types without losing type safety)
- Generic functions: `function first<T>(arr: T[]): T | undefined`
- Generic interfaces: `interface ApiResponse<T> { data: T; error: string | null }`
- Common built-in utility types:
  - `Partial<T>` — all properties optional
  - `Required<T>` — all properties required
  - `Pick<T, Keys>` — select specific properties
  - `Omit<T, Keys>` — remove specific properties
  - `Record<K, V>` — object type with known key and value types
  - `Readonly<T>` — all properties readonly
- Type narrowing with `typeof`, `in`, and type guards
- The `as` keyword for type assertions (and why to use it sparingly)
- `satisfies` operator (TypeScript 4.9+) — validate a type without widening

**Hands-on**: Create generic utility functions: API fetcher with typed responses, portfolio aggregator, generic sorting function.

**Git checkpoint**: Commit.

---

## Module 5: Svelte 5 — The Framework

**Goal**: Student understands Svelte 5's component model, reactivity system, and core features.

> **Teaching philosophy**: Students now know HTML, CSS, JavaScript, and TypeScript. Svelte is the tool that brings it all together — it's not magic, it's doing the DOM manipulation we did by hand, but better and faster. Every Svelte concept maps back to something they've already learned.

### 5.1 — What Is Svelte and Why Does It Exist?

**Concepts covered:**
- What a framework is (a structured way to build complex UIs)
- The problem frameworks solve: manual DOM updates are tedious, error-prone, and don't scale
- Svelte vs React vs Vue — Svelte's key difference: compiler, not runtime
- What "compilation" means (your Svelte code → optimized vanilla JavaScript)
- Svelte 5's key feature: runes — a new, explicit reactivity system
- Setting up a Svelte project: `pnpm create svelte@latest my-app`
  - Step-by-step walkthrough of every prompt option
  - `pnpm install`
  - `pnpm dev`
  - What the dev server is and what `localhost:5173` means
- Project structure tour: `src/`, `static/`, `svelte.config.js`, `vite.config.ts`, `tsconfig.json`
- `.svelte` files — HTML, CSS, and JavaScript in one file (component = one file)

**Hands-on**: Create a new SvelteKit project, run the dev server, explore the default files.

**Git checkpoint**: Commit initial project.

### 5.2 — Your First Component

**Concepts covered:**
- Anatomy of a `.svelte` file: `<script>`, markup (HTML), `<style>`
- The `<script lang="ts">` tag — TypeScript in Svelte
- Putting expressions in markup: `{variable}`, `{expression}`, `{functionCall()}`
- Scoped styles — CSS in a `.svelte` file only applies to that component
- Creating a new component file
- Importing and using a component: `import Card from './Card.svelte'`
- Thinking in components: breaking a UI into reusable pieces

**Hands-on**: Build a `StockCard` component that displays a stock's symbol, price, and change. Use it multiple times on a page.

**Git checkpoint**: Commit.

### 5.3 — Reactivity with $state

**Concepts covered:**
- What reactivity means (when data changes, the UI updates automatically)
- `$state` rune — declaring reactive variables
  - `let count = $state(0)` — a number that triggers UI updates when changed
  - `let stocks = $state<Stock[]>([])` — typed reactive arrays
  - `let user = $state<User | null>(null)` — nullable reactive objects
- How `$state` differs from regular `let` (Svelte tracks access and mutations)
- Reactive arrays: push, filter, map — the UI updates
- Reactive objects: property changes trigger updates
- Event handlers in Svelte: `onclick`, `oninput`, `onsubmit` (not `on:click` — Svelte 5 syntax)
- Binding values to inputs: `bind:value`

**Hands-on**: Build an interactive trading watchlist — add stocks, remove stocks, update prices. Everything reactive.

**Git checkpoint**: Commit.

### 5.4 — Derived State with $derived

**Concepts covered:**
- `$derived` rune — computed values that auto-update when dependencies change
  - `let total = $derived(items.reduce((sum, i) => sum + i.price, 0))`
  - `let filtered = $derived(stocks.filter(s => s.change > 0))`
- `$derived.by()` — for complex derivations that need multiple statements
- When to use `$derived` vs computing in the template (readability, reuse, complexity)
- Derived values are read-only — you can't assign to them
- Chain of reactivity: `$state` → `$derived` → UI

**Hands-on**: Add derived computations to the watchlist: total portfolio value, number of gainers/losers, best performer, average change percentage.

**Git checkpoint**: Commit.

### 5.5 — Side Effects with $effect

**Concepts covered:**
- `$effect` rune — run code when reactive values change
  - Auto-tracking: Svelte figures out which values the effect depends on
  - Cleanup: return a function from `$effect` to clean up (like removing event listeners)
- When to use `$effect` (DOM manipulation, logging, localStorage sync, external library integration)
- When NOT to use `$effect` (deriving state — use `$derived` instead)
- `$effect.pre()` — run before DOM updates
- Common patterns:
  - Syncing to localStorage
  - Setting up/cleaning up external libraries
  - Logging state changes in development

**Hands-on**: Persist the watchlist to localStorage using `$effect`. When the user reloads, their data is still there.

**Git checkpoint**: Commit.

### 5.6 — Props with $props

**Concepts covered:**
- `$props` rune — how parent components pass data to children
  - `let { title, price, change }: Props = $props()`
  - TypeScript interface for props
- Default values: `let { title = "Untitled" }: Props = $props()`
- Optional props
- Rest props: `let { title, ...rest }: Props = $props()` for passing through attributes
- One-way data flow: parent → child (not the other way around by default)
- Callback props: parent passes a function, child calls it (child-to-parent communication)

**Hands-on**: Refactor the watchlist into proper components: `WatchlistItem`, `WatchlistHeader`, `AddStockForm`, each with typed props.

**Git checkpoint**: Commit.

### 5.7 — Control Flow in Templates

**Concepts covered:**
- `{#if condition}...{:else if}...{:else}...{/if}` — conditional rendering
- `{#each array as item, index (key)}...{/each}` — list rendering
  - Why keys matter (DOM identity for efficient updates)
  - Destructuring in `{#each}`: `{#each stocks as { symbol, price }}`
- `{#await promise}...{:then data}...{:catch error}...{/await}` — async rendering
- `{@html rawString}` — rendering raw HTML (and why it's dangerous — XSS)
- `{@const variable = expression}` — local constants in template blocks
- `{@debug variable}` — debugging in templates (triggers debugger statement)

**Hands-on**: Build the watchlist UI with conditional rendering (empty state, loading state, error state) and proper list rendering with keys.

**Git checkpoint**: Commit.

### 5.8 — Snippets (Not Slots)

**Concepts covered:**
- What snippets are (Svelte 5's replacement for slots — reusable template pieces)
- `{#snippet name(params)}...{/snippet}` — defining a snippet
- `{@render snippetName(args)}` — rendering a snippet
- Passing snippets as props to components (component composition)
- `children` snippet — the default content passed between component tags
- Why snippets replaced slots (more powerful, typed, explicit)
- Practical patterns: card components with customizable headers/bodies/footers

**Hands-on**: Create a reusable `Card` component that accepts `header`, `body`, and `footer` snippets. Use it for different card layouts in the trading site.

**Git checkpoint**: Commit.

### 5.9 — Component Composition and Events

**Concepts covered:**
- Component hierarchy and data flow patterns
- Event handling: DOM events (`onclick`, `onkeydown`, etc.)
- Custom callback pattern: parent passes handler function via props
- Two-way binding with `bind:` (and when to avoid it)
- Component lifecycle: `onMount` from `svelte` (for browser-only code like API calls)
- `$inspect()` rune — the development-only debugging tool (replaces `$: console.log()`)
- Spreading attributes: `{...restProps}` on elements
- Component `this` binding: `bind:this` for imperative access

**Hands-on**: Build a complete `Modal` component with open/close callbacks, keyboard handling (Escape to close), and customizable content via snippets.

**Git checkpoint**: Commit.

### 5.10 — Stores and Shared State

**Concepts covered:**
- When you need shared state (data used by multiple unrelated components)
- Svelte stores: `writable`, `readable`, `derived`
- Creating a store: `export const count = writable(0)`
- Using stores in components: `$count` auto-subscription syntax
- Updating stores: `count.set(5)`, `count.update(n => n + 1)`
- Custom stores with encapsulated logic (functions that return `{ subscribe, ... }`)
- Context API: `setContext()` and `getContext()` for component tree data passing
- When to use stores vs context vs props

**Hands-on**: Create a `theme` store (dark/light mode) and a `notifications` store (toast messages). Use both across multiple components.

**Git checkpoint**: Commit.

### 5.11 — Styling in Svelte

**Concepts covered:**
- Scoped styles recap — each component's `<style>` is isolated
- `:global()` selector — when you need to style outside your component
- Dynamic styles: `class:active={isActive}`, `style:color={textColor}`
- CSS custom properties as props: `--theme-color` passed from parent
- Conditional classes pattern: `class={cn('base', isActive && 'active')}`
- Organizing styles: component-scoped vs global stylesheet (reset, typography, utilities)

**Hands-on**: Build a cohesive design system with Svelte — global styles for typography and reset, component-scoped styles for UI components, dynamic theming with CSS variables.

**Git checkpoint**: Commit.

---

## Module 6: SvelteKit — The Full Framework

**Goal**: Student understands SvelteKit's routing, data loading, form handling, and deployment.

### 6.1 — SvelteKit Project Structure

**Concepts covered:**
- What SvelteKit adds on top of Svelte (routing, SSR, API routes, build tooling)
- File-based routing: `src/routes/` directory maps to URLs
  - `src/routes/+page.svelte` → `/`
  - `src/routes/about/+page.svelte` → `/about`
  - `src/routes/blog/[slug]/+page.svelte` → `/blog/any-value`
- Special files:
  - `+page.svelte` — the page component
  - `+page.ts` — load function (runs on client AND server)
  - `+page.server.ts` — load function (server only, safe for secrets)
  - `+layout.svelte` — shared layout wrapper
  - `+layout.ts` / `+layout.server.ts` — layout load functions
  - `+error.svelte` — error page
  - `+server.ts` — API endpoint
- `src/lib/` — shared code, aliased as `$lib`
- `src/lib/server/` — server-only code (build error if imported on client)
- `static/` — static assets (images, fonts, etc.)
- Configuration files: `svelte.config.js`, `vite.config.ts`, `app.html`

**Hands-on**: Create the project structure for the trading indicators marketing site. Set up routes for: home, indicators, about, contact, individual indicator pages.

**Git checkpoint**: Commit.

### 6.2 — Layouts and Navigation

**Concepts covered:**
- `+layout.svelte` — wrapping pages with shared UI
- The `{@render children()}` in layouts
- Nested layouts: layouts can be nested (e.g., `/admin/+layout.svelte`)
- Layout groups: `(marketing)/+layout.svelte` for grouping routes without affecting URLs
- `$page` store from `$app/stores`: current URL, params, route info
- `<a>` links and SvelteKit's client-side navigation (no full page reload)
- Active link styling based on current route
- `goto()` from `$app/navigation` for programmatic navigation
- `+page.ts` with `export const prerender = true` for static pages

**Hands-on**: Build the site layout: header with navigation, main content area, footer. Active link highlighting. Consistent across all pages.

**Git checkpoint**: Commit.

### 6.3 — Loading Data

**Concepts covered:**
- `+page.ts` `load` function: `export function load({ params, url, fetch }) { ... }`
- Return value becomes `data` prop on the page: `let { data }: Props = $props()`
- Typed load functions: `import type { PageLoad } from './$types'`
- `+page.server.ts` — server-only load (for API keys, database queries, etc.)
- `+layout.ts` / `+layout.server.ts` — load data shared across multiple pages
- The `fetch` function SvelteKit provides (works on both server and client)
- Error handling: `import { error } from '@sveltejs/kit'`
- Redirects: `import { redirect } from '@sveltejs/kit'`
- URL parameters: `params.slug` from `[slug]/+page.server.ts`
- URL search params: `url.searchParams.get('q')`

**Hands-on**: Create dynamic indicator pages — each indicator loads its data from a local JSON file via the load function.

**Git checkpoint**: Commit.

### 6.4 — Form Actions

**Concepts covered:**
- `+page.server.ts` `actions`: `export const actions = { default: async ({ request }) => { ... } }`
- Named actions: `?/subscribe`, `?/contact`
- Getting form data: `const formData = await request.formData()`
- Returning data from actions: validation errors, success messages
- `use:enhance` — progressive enhancement (form works without JS, better with JS)
- `$page.form` — accessing returned action data
- Form validation patterns: server-side validation, returning field errors
- Redirect after successful form submission

**Hands-on**: Build the newsletter signup form and contact form with proper server-side validation, error display, and success states.

**Git checkpoint**: Commit.

### 6.5 — API Routes

**Concepts covered:**
- `+server.ts` — creating API endpoints in SvelteKit
- HTTP methods: `export function GET({ url }) { ... }`, `POST`, `PUT`, `DELETE`
- Returning JSON: `return json({ data })` from `@sveltejs/kit`
- Reading request body: `const data = await request.json()`
- URL parameters in API routes
- Headers and status codes
- When to use API routes vs form actions (API routes for client-side fetching, webhooks, external consumers; form actions for form submissions)
- CORS considerations (brief)

**Hands-on**: Create an API route that serves indicator data as JSON. Create another that handles newsletter signup by calling an external API (Mailchimp/ConvertKit).

**Git checkpoint**: Commit.

### 6.6 — Error Handling and Loading States

**Concepts covered:**
- `+error.svelte` — custom error pages
- `$page.error` and `$page.status` in error pages
- Nested error boundaries — errors bubble up to the nearest `+error.svelte`
- `+layout.svelte` error handling
- Loading states: SvelteKit's built-in loading indicators
- `{#await}` in templates for client-side async
- `onNavigate` and `afterNavigate` from `$app/navigation`
- Global error handling patterns

**Hands-on**: Build custom 404 and 500 error pages. Add loading transitions between pages.

**Git checkpoint**: Commit.

### 6.7 — Environment Variables and Configuration

**Concepts covered:**
- `.env` files and why they're not committed to git
- `$env/static/private` — build-time server-only vars
- `$env/static/public` — build-time public vars (prefixed with `PUBLIC_`)
- `$env/dynamic/private` — runtime server vars
- `$env/dynamic/public` — runtime public vars
- When to use static vs dynamic env vars
- `.env.example` — documenting required variables without values
- Security: never expose API keys to the client

**Hands-on**: Set up environment variables for the newsletter API key and contact form email endpoint. Use them in server routes.

**Git checkpoint**: Commit.

---

## Module 7: Project 1 — Trading Indicators Marketing Site

**Goal**: Student builds a complete, deployable, professional marketing site from scratch using everything learned.

> **This is a guided build, not a blank slate.** Every file is provided. Every step is explained. Students type (or copy-paste) the code, but they understand WHY each piece exists because of Modules 0-6.

### 7.1 — Project Setup and Architecture

**What gets built:**
- SvelteKit project initialization with TypeScript strict mode
- Project structure planning (routes, components, lib)
- Design system: colors, typography, spacing CSS variables
- Global styles: reset, base typography
- Type definitions for all data structures (indicators, testimonials, FAQ, etc.)
- Component inventory planning

**Files created:**
- `svelte.config.js` (with adapter)
- `tsconfig.json` (strict mode)
- `src/app.html` (with meta tags, fonts)
- `src/app.css` (global styles, CSS variables)
- `src/lib/types/index.ts` (all TypeScript types)
- `src/lib/data/indicators.ts` (indicator data)
- `src/lib/data/testimonials.ts` (testimonial data)
- `src/lib/data/faq.ts` (FAQ data)

**Git checkpoint**: Commit "Initialize project structure and design system"

### 7.2 — Layout and Navigation

**What gets built:**
- Root layout with header, main, footer
- Responsive navigation: desktop horizontal nav, mobile hamburger menu
- Logo component
- Navigation links with active state
- Footer with links, copyright, social media icons
- Smooth page transitions

**Files created/modified:**
- `src/routes/+layout.svelte`
- `src/lib/components/Header.svelte`
- `src/lib/components/Navigation.svelte`
- `src/lib/components/MobileMenu.svelte`
- `src/lib/components/Footer.svelte`
- `src/lib/components/Logo.svelte`

**Git checkpoint**: Commit "Add layout, navigation, and footer"

### 7.3 — Home Page — Hero and Introduction

**What gets built:**
- Hero section with headline, subtitle, CTA button
- GSAP scroll animations on the hero
- Introduction/value proposition section
- Stats bar (18,000+ traders, X indicators, etc.)
- Animated number counters with GSAP

**Files created/modified:**
- `src/routes/+page.svelte`
- `src/lib/components/Hero.svelte`
- `src/lib/components/StatsBar.svelte`
- `src/lib/utils/animations.ts` (GSAP utility functions)

**GSAP teaching moment:** Installing GSAP, creating reusable animation utilities, scroll-triggered animations, performance best practices.

**Git checkpoint**: Commit "Build home page hero and stats sections"

### 7.4 — Home Page — Features and Indicators Showcase

**What gets built:**
- Features grid section (why choose Explosive Swings)
- Indicator showcase cards with hover effects
- "See all indicators" CTA
- Testimonials carousel/grid
- GSAP staggered reveal animations on scroll

**Files created/modified:**
- `src/lib/components/FeaturesGrid.svelte`
- `src/lib/components/IndicatorCard.svelte`
- `src/lib/components/IndicatorShowcase.svelte`
- `src/lib/components/TestimonialCard.svelte`
- `src/lib/components/Testimonials.svelte`

**Git checkpoint**: Commit "Add features grid, indicator showcase, and testimonials"

### 7.5 — Home Page — FAQ, Newsletter, and CTA

**What gets built:**
- FAQ accordion section (click to expand/collapse)
- Newsletter signup form (with form action)
- Final CTA section
- Complete home page assembly

**Files created/modified:**
- `src/lib/components/FAQ.svelte`
- `src/lib/components/FAQItem.svelte`
- `src/lib/components/NewsletterSignup.svelte`
- `src/lib/components/CTASection.svelte`
- Newsletter API route: `src/routes/api/newsletter/+server.ts`

**Git checkpoint**: Commit "Add FAQ, newsletter signup, and CTA sections"

### 7.6 — Indicators Page

**What gets built:**
- All indicators listed with filtering/sorting
- Category filters (trend, momentum, volume, etc.)
- Indicator detail cards with descriptions, features, pricing
- Link to individual indicator pages

**Files created/modified:**
- `src/routes/indicators/+page.svelte`
- `src/routes/indicators/+page.ts` (load function)
- `src/lib/components/IndicatorFilter.svelte`
- `src/lib/components/IndicatorList.svelte`
- `src/lib/components/IndicatorDetailCard.svelte`

**Git checkpoint**: Commit "Build indicators listing page with filters"

### 7.7 — Individual Indicator Pages

**What gets built:**
- Dynamic route: `/indicators/[slug]`
- Individual indicator detail page
- Feature list, screenshots/previews, pricing
- Related indicators section
- "Get This Indicator" CTA button

**Files created/modified:**
- `src/routes/indicators/[slug]/+page.svelte`
- `src/routes/indicators/[slug]/+page.ts` (load function with slug parameter)
- `src/lib/components/IndicatorDetail.svelte`
- `src/lib/components/RelatedIndicators.svelte`
- `src/lib/components/PricingCard.svelte`

**Git checkpoint**: Commit "Build dynamic indicator detail pages"

### 7.8 — About Page

**What gets built:**
- Billy's story and credentials
- Trading philosophy section
- Community stats and social proof
- Team/mentorship background (Goldman Sachs connection, Simpler Trading)
- Professional photography/headshot placement

**Files created/modified:**
- `src/routes/about/+page.svelte`
- `src/lib/components/AboutHero.svelte`
- `src/lib/components/Timeline.svelte`
- `src/lib/components/CredentialsSection.svelte`

**Git checkpoint**: Commit "Build about page"

### 7.9 — Contact Page

**What gets built:**
- Contact form with server-side validation
- Form fields: name, email, subject, message
- Form action handling
- Success/error states
- Anti-spam honeypot field
- Contact information sidebar

**Files created/modified:**
- `src/routes/contact/+page.svelte`
- `src/routes/contact/+page.server.ts` (form action)
- `src/lib/components/ContactForm.svelte`
- `src/lib/components/ContactInfo.svelte`
- `src/lib/utils/validation.ts`

**Git checkpoint**: Commit "Build contact page with server-side form validation"

### 7.10 — SEO and Meta Tags

**What gets built:**
- SEO component for dynamic meta tags
- Open Graph tags for social media sharing
- Twitter Card meta tags
- Canonical URLs
- Structured data (JSON-LD) for Google rich results
- `sitemap.xml` generation
- `robots.txt`
- Proper heading hierarchy audit
- Image alt text audit
- Page speed considerations: image optimization, lazy loading

**Files created/modified:**
- `src/lib/components/SEO.svelte`
- `src/routes/sitemap.xml/+server.ts`
- `src/routes/robots.txt/+server.ts`
- All pages updated with SEO component

**Teaching moment**: What Google looks for, how to check your SEO score (Lighthouse), what structured data is and why it matters.

**Git checkpoint**: Commit "Add comprehensive SEO implementation"

### 7.11 — Accessibility Audit and Polish

**What gets built:**
- Keyboard navigation: all interactive elements focusable, logical tab order
- ARIA labels where needed (icons, complex components)
- Screen reader testing walkthrough
- Color contrast verification
- Focus visible styles
- Skip-to-content link
- Reduced motion support for GSAP animations
- Semantic HTML audit

**Files modified:** All components audited and updated as needed.

**Teaching moment**: Why accessibility matters (moral, legal, SEO), how to test with screen readers, WCAG AA standards overview.

**Git checkpoint**: Commit "Accessibility audit and improvements"

### 7.12 — Performance and Final Polish

**What gets built:**
- Image optimization (WebP, lazy loading, proper sizing)
- Font loading optimization (font-display: swap)
- Lighthouse audit and fixes
- Component cleanup: remove unused imports, consolidate shared styles
- Final responsive design check across all breakpoints
- Cross-browser testing checklist
- Loading performance: code splitting, preloading

**Git checkpoint**: Commit "Performance optimization and final polish"

### 7.13 — Deployment

**What gets built:**
- Choosing an adapter: `@sveltejs/adapter-vercel` or `@sveltejs/adapter-cloudflare`
- Setting up hosting account (step-by-step with screenshots)
- Connecting Git repository
- Environment variables in production
- Custom domain setup (if applicable)
- SSL/HTTPS verification
- Post-deployment testing checklist
- Setting up basic analytics (Plausible or similar privacy-respecting option)

**Hands-on**: Student deploys their site to a live URL.

**Git checkpoint**: Commit "Configure deployment" → Push → Site is live

---

## Future Phases (Out of Scope)

> These phases build on the beginner foundation above. They are planned but not detailed in this document.

### Phase 2: Intermediate — Full SaaS Platform
- Authentication system (Supabase or custom)
- Stripe payments (one-time + subscriptions)
- User dashboard (purchases, subscriptions, downloads, license keys)
- Admin dashboard (sales analytics, subscriber management)
- Database integration
- Email notifications
- Protected routes and role-based access

### Phase 3: Advanced — Real-Time Trading Room
- WebSocket integration for real-time data
- Role-based authentication (admin, moderator, member)
- Complex state management
- Performance optimization for high-frequency updates
- Comprehensive testing (Vitest + Playwright)
- CI/CD pipeline
- Production monitoring

---

## Appendix: Git Workflow Summary

Every lesson follows this pattern:

1. **Before starting**: `git status` (clean working directory)
2. **After completing lesson code**: `git add .`
3. **Commit with descriptive message**: `git commit -m "Module X.Y: Brief description of what was built"`
4. **Periodically**: `git log --oneline` to review history

Branch workflow (introduced in later modules):
- `main` — always deployable
- Feature branches for each project section
- Merge via pull request (when GitHub is introduced)

---

## Appendix: Project 1 File Tree (Final)

```
trading-indicators-site/
├── src/
│   ├── app.html
│   ├── app.css
│   ├── lib/
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── data/
│   │   │   ├── indicators.ts
│   │   │   ├── testimonials.ts
│   │   │   ├── faq.ts
│   │   │   └── site-config.ts
│   │   ├── components/
│   │   │   ├── Header.svelte
│   │   │   ├── Navigation.svelte
│   │   │   ├── MobileMenu.svelte
│   │   │   ├── Footer.svelte
│   │   │   ├── Logo.svelte
│   │   │   ├── Hero.svelte
│   │   │   ├── StatsBar.svelte
│   │   │   ├── FeaturesGrid.svelte
│   │   │   ├── IndicatorCard.svelte
│   │   │   ├── IndicatorShowcase.svelte
│   │   │   ├── IndicatorDetailCard.svelte
│   │   │   ├── IndicatorDetail.svelte
│   │   │   ├── IndicatorFilter.svelte
│   │   │   ├── IndicatorList.svelte
│   │   │   ├── RelatedIndicators.svelte
│   │   │   ├── PricingCard.svelte
│   │   │   ├── TestimonialCard.svelte
│   │   │   ├── Testimonials.svelte
│   │   │   ├── FAQ.svelte
│   │   │   ├── FAQItem.svelte
│   │   │   ├── NewsletterSignup.svelte
│   │   │   ├── CTASection.svelte
│   │   │   ├── ContactForm.svelte
│   │   │   ├── ContactInfo.svelte
│   │   │   ├── AboutHero.svelte
│   │   │   ├── Timeline.svelte
│   │   │   ├── CredentialsSection.svelte
│   │   │   ├── SEO.svelte
│   │   │   └── Modal.svelte
│   │   └── utils/
│   │       ├── animations.ts
│   │       └── validation.ts
│   └── routes/
│       ├── +layout.svelte
│       ├── +page.svelte
│       ├── +error.svelte
│       ├── about/
│       │   └── +page.svelte
│       ├── contact/
│       │   ├── +page.svelte
│       │   └── +page.server.ts
│       ├── indicators/
│       │   ├── +page.svelte
│       │   ├── +page.ts
│       │   └── [slug]/
│       │       ├── +page.svelte
│       │       └── +page.ts
│       ├── api/
│       │   └── newsletter/
│       │       └── +server.ts
│       ├── sitemap.xml/
│       │   └── +server.ts
│       └── robots.txt/
│           └── +server.ts
├── static/
│   ├── favicon.ico
│   ├── og-image.png
│   └── images/
│       └── indicators/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── svelte.config.js
├── tsconfig.json
└── vite.config.ts
```
