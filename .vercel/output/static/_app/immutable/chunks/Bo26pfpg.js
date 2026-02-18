const n=`---
title: Setting Up Your Development Environment
---

## What VS Code Is and Why Developers Use It

VS Code (Visual Studio Code) is a **code editor**—not a word processor. It's built for programming: syntax highlighting, autocomplete, integrated terminal, and extensions for every language. Developers use it because it's free, fast, and works the same on Mac, Windows, and Linux.

## Installing VS Code

1. Go to [code.visualstudio.com](https://code.visualstudio.com)
2. Download for your OS (Mac or Windows)
3. Install using the default options

## Essential VS Code Extensions

Open the Extensions panel (\`Cmd+Shift+X\` on Mac, \`Ctrl+Shift+X\` on Windows) and install:

| Extension     | Purpose                                   |
|--------------|--------------------------------------------|
| Svelte for VS Code | Syntax and IntelliSense for Svelte       |
| Prettier     | Auto-format code on save                    |
| Error Lens   | Show errors inline                          |
| GitLens      | Git history and blame                       |
| Auto Rename Tag | Rename HTML tags and their closing pair |

## VS Code Settings

1. Open Settings (\`Cmd+,\` or \`Ctrl+,\`)
2. Search for and set:
   - **Format On Save**: \`true\`
   - **Default Formatter**: Prettier
   - **Tab Size**: \`2\`

## What a Terminal Is

The **terminal** (or command line) lets you run text commands instead of clicking. Developers use it for running servers, installing tools, and using Git. Everything we do in this course can be done from the terminal.

### Opening the Integrated Terminal in VS Code

Press \`\` Ctrl+\` \`\` (backtick) or use **Terminal → New Terminal**.

## Terminal Basics

| Command | Purpose | Expected output (Mac/Linux) |
|--------|---------|---------------------------|
| \`pwd\` | Where am I? | \`/Users/you/svelte-course-workspace\` |
| \`ls\` (Mac/Linux) / \`dir\` (Windows) | What's in this folder? | List of files (e.g. \`index.html\`, \`styles.css\`) |
| \`cd foldername\` | Move into a folder |
| \`cd ..\` | Go up one level |
| \`mkdir myfolder\` | Create a folder |
| \`touch myfile.txt\` (Mac/Linux) / \`New-Item myfile.txt\` (Windows) | Create a file |
| \`clear\` | Clean the screen |

**Pro tips:**
- **Tab completion** — Type the first few letters and press Tab to auto-complete
- **Up arrow** — Repeat the last command

## What PATH Is

**PATH** is your computer's "phone book" for programs. When you type \`node\`, the computer looks in PATH to find where \`node\` lives. If a program isn't in PATH, you get "command not found."

## Installing Node.js

1. Go to [nodejs.org](https://nodejs.org)
2. Download the **LTS** (Long Term Support) version
3. Run the installer
4. Verify:

\`\`\`bash
node --version
npm --version
\`\`\`

You should see version numbers (e.g., \`v20.10.0\` and \`10.2.0\`).

## Installing pnpm

We use pnpm for its speed and disk efficiency:

\`\`\`bash
npm install -g pnpm
\`\`\`

Verify:

\`\`\`bash
pnpm --version
\`\`\`

## Installing Git

1. Download from [git-scm.com](https://git-scm.com)
2. Install with defaults
3. Verify: \`git --version\`
4. Configure (replace with your name and email):

\`\`\`bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
\`\`\`

## Creating Your Course Workspace

\`\`\`bash
mkdir svelte-course-workspace
cd svelte-course-workspace
touch test.txt
\`\`\`

Open this folder in VS Code: **File → Open Folder** and select \`svelte-course-workspace\`.

## Intentional Break Exercise

Run a command that doesn't exist:

\`\`\`bash
xyzzy
\`\`\`

You'll see something like: \`command not found: xyzzy\` or \`'xyzzy' is not recognized\`. This is normal. Errors are how you learn—read them, don't fear them.
`;export{n as default};
