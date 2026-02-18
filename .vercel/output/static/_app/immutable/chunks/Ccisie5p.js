const n=`---
title: Reading Errors Like a Developer
---

## Errors Are Normal

Errors are not signs of failure. They're how you learn. Every developer sees thousands of them. The skill is **reading** them and fixing the cause.

## Anatomy of an Error Message

Most errors have:

1. **Type** — What kind of error (SyntaxError, ReferenceError, etc.)
2. **Message** — What went wrong in plain English
3. **Location** — File name and line number
4. **Stack trace** — The path of function calls that led to the error

## Common Error Patterns

| Error | What it means |
|-------|---------------|
| "X is not defined" | You used a name that doesn't exist (typo or missing import) |
| "Unexpected token" | Syntax mistake—missing bracket, comma, or quote |
| "Cannot read property of undefined/null" | You tried to use something that doesn't exist |
| "Module not found" | Wrong file path or you didn't run \`pnpm install\` |
| "Command not found" | Tool not installed or not in PATH |

## How to Google an Error

1. Copy the error message
2. Remove file-specific paths (e.g., \`/Users/you/project/\`)
3. Add the language or framework name
4. Search

Example: \`TypeError: Cannot read property 'map' of undefined svelte\` often finds the exact fix.

## How to Read Documentation

Priority order:

1. **Official docs** — Most accurate, often have examples
2. **Stack Overflow** — Real problems, real solutions
3. **Blog posts** — Can be outdated
4. **AI** — Useful but verify—it can hallucinate

## When to Ask for Help

- After you've tried to fix it
- After you've searched
- When you're stuck for more than 15–30 minutes

## How to Ask Good Questions

1. **Describe what you're trying to do**
2. **Show the error** (full message, not a screenshot)
3. **Show relevant code** (minimal example)
4. **Say what you've already tried**

## Exercise: Analyze These Errors

Given each error, identify:
1. What type of error it is
2. What file and line
3. What you think went wrong
4. What you would search for

**Error 1:**
\`\`\`
ReferenceError: prnit is not defined
  at main.js:5
\`\`\`

**Error 2:**
\`\`\`
SyntaxError: Unexpected token '}'
  at script.js:12
\`\`\`

**Error 3:**
\`\`\`
TypeError: Cannot read properties of undefined (reading 'length')
  at getTotal (utils.js:8)
\`\`\`

**Error 4:**
\`\`\`
Error: Cannot find module './components/Header'
  at App.svelte:3
\`\`\`

**Error 5:**
\`\`\`
bash: pnmp: command not found
\`\`\`

*(Answers: 1) Typo—prnit vs print; 2) Extra or missing brace; 3) Variable is undefined when .length is called; 4) Wrong path or file doesn't exist; 5) Typo—pnmp vs pnpm, or pnpm not installed.)*
`;export{n as default};
