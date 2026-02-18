const e=`---
title: Git Fundamentals
---

## What Version Control Is

Imagine save points in a video game. You can go back to any previous state if something goes wrong. **Version control** does that for code. Every change is recorded. You can compare, revert, and collaborate without losing work.

## Why Every Professional Uses Git

Git is the standard. Every company uses it. Every open-source project uses it. Learning Git early pays off.

## Repository = Project Folder That Git Tracks

A **repository** (or "repo") is a folder where Git records every change. Initialize it with:

\`\`\`bash
git init
\`\`\`

## The Three States

Git has three places your files can be:

1. **Working directory** — Your actual files. You edit here.
2. **Staging area** — Files you've marked "ready to save." Like putting items on a conveyor belt.
3. **Committed** — A permanent snapshot. Like pressing the save button.

## Essential Git Commands

| Command | Purpose |
|---------|---------|
| \`git init\` | Start tracking this folder |
| \`git status\` | What's changed? |
| \`git add .\` | Stage all changes (put everything on the conveyor belt) |
| \`git add filename\` | Stage one file |
| \`git commit -m "message"\` | Save a snapshot with a message |
| \`git log\` | View history |
| \`git diff\` | See what changed |

## Writing Good Commit Messages

Use **imperative mood**—like giving a command:

- ✓ "Add header component"
- ✓ "Fix typo in contact form"
- ✗ "Added header component" (past tense)
- ✗ "fixed stuff" (vague)

## .gitignore

Some files should never be committed: \`node_modules\`, \`.env\`, build output. Create a \`.gitignore\` file:

\`\`\`plaintext
node_modules
.env
.DS_Store
\`\`\`

## Hands-On

1. Create a repo: \`git init\`
2. Add a file, then run \`git status\`
3. Stage it: \`git add .\`
4. Commit: \`git commit -m "Add initial file"\`
5. View history: \`git log\`

## Intentional Break Exercise

Try to commit with no staged files:

\`\`\`bash
git commit -m "empty"
\`\`\`

You'll see: "nothing added to commit." Git is telling you there's nothing on the staging area. Stage first, then commit.

---

**Not yet:** Branching, merging, and remotes (GitHub) come later when we need them.
`;export{e as default};
