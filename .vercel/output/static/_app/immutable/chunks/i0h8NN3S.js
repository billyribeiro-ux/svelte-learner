const e=`---
title: Why TypeScript
---

## Problems TypeScript Solves

JavaScript is flexible—too flexible. You can pass a string where a number is expected, call methods that don't exist, and only discover bugs at runtime.

**Pain first:** Imagine you wrote this in your watchlist from Module 3:

\`\`\`javascript
function calculateTotalValue(prices) {
  return prices.reduce((sum, p) => sum + p.price, 0);
}

const total = calculateTotalValue(watchlist); // Oops—watchlist is an array of { symbol, price }
// But you passed the wrong thing: total = calculateTotalValue("AAPL") 
// Result: "AAPL".reduce is not a function — only at runtime, when a user clicks!
\`\`\`

With TypeScript, the compiler would error *before* you run: "Argument of type 'string' is not assignable to parameter of type 'Price[]'". You fix it before users see it.

TypeScript adds **static typing**: the compiler checks your types before the code runs. It catches:

- **Typos** — \`portfolio.totlValue\` → error: \`totlValue\` doesn't exist
- **Wrong types** — \`calculateGain("AAPL", "100")\` → error: expected \`number\`, got \`string\`
- **Missing properties** — Creating an order without \`quantity\` → caught at build time
- **Refactor mistakes** — Renaming a property? TypeScript finds every place that breaks

## The Compile Step

TypeScript is a **superset** of JavaScript. You write \`.ts\` files; they are compiled (transpiled) to plain \`.js\` that browsers and Node.js run. The compiler strips type annotations and emits valid JavaScript.

\`\`\`bash
# Compile a single file
npx tsc app.ts

# Output: app.js (runnable JavaScript)
\`\`\`

The compile step runs automatically in SvelteKit: Vite (or your build tool) uses the TypeScript compiler under the hood. You edit \`.ts\` or \`.svelte\` files; the dev server compiles them on the fly.

## tsconfig.json

A \`tsconfig.json\` file tells the TypeScript compiler how to behave. SvelteKit projects include one by default.

Key options:

| Option | Purpose |
|--------|---------|
| \`strict\` | Enables all strict type checks (recommended) |
| \`target\` | Which JS version to emit (e.g., \`"ES2022"\`) |
| \`module\` | Module system (e.g., \`"ESNext"\`) |
| \`moduleResolution\` | How to resolve imports (\`"bundler"\` for Vite) |
| \`include\` / \`exclude\` | Which files to compile |

\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler"
  },
  "include": ["src/**/*"]
}
\`\`\`

With \`strict: true\`, you get the full benefit of TypeScript: no implicit \`any\`, strict null checks, and stricter function types. Start strict and fix errors as they appear—it pays off.

## Concepts Recap

- **Static typing** — Types are checked at compile time, not runtime
- **Transpilation** — TypeScript → JavaScript; types are erased in the output
- **tsconfig.json** — Controls compiler behavior; \`strict\` is your friend

## Hands-On: Add TypeScript to a Svelte Project

1. If you don't have a SvelteKit project yet, create one:

\`\`\`bash
pnpm create svelte@latest my-portfolio --template skeleton
# Choose: TypeScript, ESLint, Prettier, Playwright (optional)
cd my-portfolio
pnpm install
\`\`\`

2. Open \`tsconfig.json\` and note the \`strict\` setting. Try introducing a type error in \`src/routes/+page.svelte\`:

\`\`\`svelte
<script lang="ts">
  let totalValue: number = 1500;
  totalValue = "not a number"; // TypeScript will error
<\/script>
\`\`\`

3. Run the dev server and watch the terminal—TypeScript will report the error before the app runs.

4. Fix the error by using a valid number or removing the bad assignment. Commit:

\`\`\`bash
git add .
git commit -m "Verify TypeScript strict mode catches type errors"
\`\`\`

---

**Next up:** Basic types—primitives, annotations, inference, and unions.
`;export{e as default};
