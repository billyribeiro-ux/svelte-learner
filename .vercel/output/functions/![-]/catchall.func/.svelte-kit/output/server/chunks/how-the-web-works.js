const howTheWebWorks = `---
title: How the Web Works
---

## What Happens When You Type a URL and Hit Enter

You type \`https://google.com\` and press Enter. Within milliseconds, a page appears. Here's what happens behind the scenes:

1. **DNS Lookup** — Your computer asks "What's the numeric address (IP) for google.com?" A DNS server answers with something like \`142.250.80.46\`.

2. **Connection** — Your browser connects to that server using TCP.

3. **HTTP Request** — Your browser sends a message: "Hey server, give me the page at \`/\`." This is an HTTP **GET** request.

4. **Server Response** — The server sends back HTML, CSS, and JavaScript files.

5. **Rendering** — Your browser receives the files and builds the page you see: layout (HTML), styling (CSS), and interactivity (JavaScript).

All of this happens so fast we take it for granted—but understanding it helps you build better web applications.

## Client vs. Server

Two computers are always involved:

- **Client** — Your computer or phone. It runs a browser (Chrome, Safari, Firefox). The client **requests** things.
- **Server** — A computer somewhere on the internet that **responds** with data. It might run a database, handle authentication, or serve files.

When you build a SvelteKit app, you write code that runs in both places: some in the browser (client), some on the server.

## What a Browser Actually Does

A browser is a program that:

1. **Requests** resources (HTML, CSS, JS, images) from servers
2. **Renders** HTML into a visual page
3. **Applies** CSS for layout, colors, and typography
4. **Executes** JavaScript to make the page interactive

Think of a house:

- **HTML** = Walls and rooms (structure)
- **CSS** = Paint, furniture, curtains (appearance)
- **JavaScript** = Electricity, plumbing, smart home (behavior)

## Static vs. Dynamic Websites

- **Static** — The server sends the same files to everyone. No database, no personalized content. Great for marketing sites and documentation.
- **Dynamic** — The server generates different content based on who's asking (user accounts, real-time data). Requires a backend.

We'll build a static marketing site first, then add dynamic features in later phases.

## What an API Is

Imagine a restaurant:

- **You** (the client) look at the **menu** (API documentation)
- You **order** (send a request: "I'd like the burger")
- The **kitchen** (server) prepares it
- The **waiter** brings it back (the response)

An **API** (Application Programming Interface) is the "menu" and the rules for how to order. You send a request (e.g., "Give me stock prices for AAPL"), and the server sends back data (often JSON).

## HTTP Verbs (High-Level)

- **GET** — "Give me something." Used when you load a page or fetch data.
- **POST** — "Here's something for you to process." Used when you submit a form or send data.

We'll use both when we build forms and API routes in SvelteKit.

---

**Next up:** Setting up your development environment so you can start building.
`;
export {
  howTheWebWorks as default
};
