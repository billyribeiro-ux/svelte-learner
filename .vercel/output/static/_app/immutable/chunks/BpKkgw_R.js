const e=`---
title: Supabase Auth Overview
module: 9
order: 1
concepts:
  - Email/password authentication
  - OAuth (Google, GitHub)
  - JWT session in HTTP-only cookie
  - getUser(), signInWithPassword, signUp, signOut
---

## Key Concepts

- **Authentication** — Proving who you are
- **Session** — JWT in HTTP-only cookie (XSS-safe)
- **getUser()** — Server-side session validation from cookies

## Teaching

Supabase handles password hashing, session tokens, and secure storage. The session is a JWT stored in an HTTP-only cookie—JavaScript cannot read it, preventing XSS from stealing sessions. On the server, we call \`getUser()\` to validate the cookie and get the current user.

## No Code Yet

Read Supabase Auth docs. Understand the sign-up, sign-in, and session flow before implementing.
`;export{e as default};
