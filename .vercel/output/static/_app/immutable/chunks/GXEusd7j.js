const n=`---
title: Layout & Navigation
module: 7
order: 2
---

## Overview

Build the shared layout with Header, Nav, Footer, Logo, and MobileMenu. These components wrap every page and provide consistent navigation across the site.

## File Paths

\`\`\`
src/lib/components/
├── Header.svelte
├── Nav.svelte
├── Footer.svelte
├── Logo.svelte
└── MobileMenu.svelte

src/routes/
└── +layout.svelte
\`\`\`

## Step 1: Logo Component

Create \`src/lib/components/Logo.svelte\`:

\`\`\`svelte
<script lang="ts">
  let { href = '/' } = $props();
<\/script>

<a href={href} class="logo" aria-label="Trading Indicators - Home">
  <span class="logo-text">TI</span>
</a>

<style>
  .logo {
    text-decoration: none;
    font-weight: 800;
    font-size: var(--text-xl);
    color: var(--color-primary);
  }
  .logo-text { letter-spacing: -0.02em; }
</style>
\`\`\`

## Step 2: Nav Component

Create \`src/lib/components/Nav.svelte\`:

\`\`\`svelte
<script lang="ts">
  import { page } from '$app/stores';

  const links = [
    { href: '/', label: 'Home' },
    { href: '/indicators', label: 'Indicators' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' }
  ];
<\/script>

<nav class="nav" aria-label="Main navigation">
  <ul class="nav-list">
    {#each links as link}
      <li>
        <a
          href={link.href}
          class="nav-link"
          class:active={$page.url.pathname === link.href || (link.href !== '/' && $page.url.pathname.startsWith(link.href))}
        >
          {link.label}
        </a>
      </li>
    {/each}
  </ul>
</nav>

<style>
  .nav-list {
    display: flex;
    gap: var(--space-6);
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .nav-link {
    text-decoration: none;
    color: var(--color-text);
    font-weight: 500;
    padding: var(--space-2) 0;
    transition: color 0.2s;
  }
  .nav-link:hover { color: var(--color-primary); }
  .nav-link.active { color: var(--color-primary); border-bottom: 2px solid var(--color-primary); }
</style>
\`\`\`

## Step 3: MobileMenu Component

Create \`src/lib/components/MobileMenu.svelte\`:

\`\`\`svelte
<script lang="ts">
  import { page } from '$app/stores';

  let { open = $bindable(false) } = $props();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/indicators', label: 'Indicators' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' }
  ];

  function close() {
    open = false;
  }
<\/script>

{#if open}
  <div class="mobile-menu" role="dialog" aria-label="Mobile menu">
    <ul class="mobile-nav-list">
      {#each links as link}
        <li>
          <a href={link.href} class="mobile-nav-link" onclick={close}>
            {link.label}
          </a>
        </li>
      {/each}
    </ul>
    <button class="close-btn" onclick={close} aria-label="Close menu">×</button>
  </div>
{/if}

<style>
  .mobile-menu {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: var(--color-bg-dark);
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 100;
  }
  .mobile-nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
    text-align: center;
  }
  .mobile-nav-list li { margin-bottom: var(--space-6); }
  .mobile-nav-link {
    text-decoration: none;
    color: white;
    font-size: var(--text-xl);
  }
  .close-btn {
    position: absolute;
    top: var(--space-4);
    right: var(--space-4);
    background: none;
    border: none;
    color: white;
    font-size: 2rem;
    cursor: pointer;
  }
</style>
\`\`\`

## Step 4: Header Component

Create \`src/lib/components/Header.svelte\`:

\`\`\`svelte
<script lang="ts">
  import Logo from './Logo.svelte';
  import Nav from './Nav.svelte';
  import MobileMenu from './MobileMenu.svelte';

  let menuOpen = $state(false);
<\/script>

<header class="header">
  <div class="header-inner">
    <Logo />
    <Nav class="desktop-nav" />
    <button
      class="mobile-toggle"
      aria-label="Toggle menu"
      onclick={() => (menuOpen = !menuOpen)}
    >
      {menuOpen ? '×' : '☰'}
    </button>
  </div>
  <MobileMenu bind:open={menuOpen} />
</header>

<style>
  .header {
    border-bottom: 1px solid rgba(0,0,0,0.08);
    padding: var(--space-4) var(--space-8);
  }
  .header-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
  }
  .desktop-nav { display: none; }
  @media (min-width: 768px) {
    .desktop-nav { display: block; }
    .mobile-toggle { display: none; }
  }
  .mobile-toggle {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    padding: var(--space-2);
  }
</style>
\`\`\`

**Note:** For the \`Nav\` component to work as a class, you may use a \`<nav>\` wrapper. Adjust \`Header.svelte\` to render \`<nav class="desktop-nav"><Nav /></nav>\` if your Nav exports a \`<nav>\` element, or add a \`class\` prop to Nav.

Simplified Header with inline Nav:

\`\`\`svelte
<script lang="ts">
  import Logo from './Logo.svelte';
  import Nav from './Nav.svelte';
  import MobileMenu from './MobileMenu.svelte';

  let menuOpen = $state(false);
<\/script>

<header class="header">
  <div class="header-inner">
    <Logo />
    <div class="desktop-nav">
      <Nav />
    </div>
    <button
      class="mobile-toggle"
      aria-label="Toggle menu"
      onclick={() => (menuOpen = !menuOpen)}
    >
      {menuOpen ? '×' : '☰'}
    </button>
  </div>
  <MobileMenu bind:open={menuOpen} />
</header>

<style>
  .header {
    border-bottom: 1px solid rgba(0,0,0,0.08);
    padding: var(--space-4) var(--space-8);
  }
  .header-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
  }
  .desktop-nav { display: none; }
  @media (min-width: 768px) {
    .desktop-nav { display: block; }
    .mobile-toggle { display: none; }
  }
  .mobile-toggle {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    padding: var(--space-2);
  }
</style>
\`\`\`

## Step 5: Footer Component

Create \`src/lib/components/Footer.svelte\`:

\`\`\`svelte
<script lang="ts">
  import Logo from './Logo.svelte';
<\/script>

<footer class="footer">
  <div class="footer-inner">
    <Logo />
    <nav class="footer-nav" aria-label="Footer navigation">
      <a href="/indicators">Indicators</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
    <p class="copyright">© {new Date().getFullYear()} Trading Indicators. All rights reserved.</p>
  </div>
</footer>

<style>
  .footer {
    margin-top: auto;
    background: var(--color-bg-dark);
    color: white;
    padding: var(--space-12) var(--space-8);
  }
  .footer-inner {
    max-width: 1200px;
    margin: 0 auto;
    text-align: center;
  }
  .footer-nav {
    display: flex;
    gap: var(--space-6);
    justify-content: center;
    margin: var(--space-6) 0;
  }
  .footer-nav a {
    color: rgba(255,255,255,0.8);
    text-decoration: none;
  }
  .footer-nav a:hover { color: white; }
  .copyright {
    font-size: var(--text-sm, 0.875rem);
    color: rgba(255,255,255,0.6);
    margin: 0;
  }
</style>
\`\`\`

## Step 6: Root Layout

Update \`src/routes/+layout.svelte\`:

\`\`\`svelte
<script>
  import '../app.css';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
<\/script>

<div class="layout">
  <Header />
  <main>
    {@render children()}
  </main>
  <Footer />
</div>

<style>
  .layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  main { flex: 1; }
</style>
\`\`\`

## Hands-On Checklist

1. [ ] Create \`Logo.svelte\` with link to home
2. [ ] Create \`Nav.svelte\` with active link styling using \`$page\`
3. [ ] Create \`MobileMenu.svelte\` with overlay and close button
4. [ ] Create \`Header.svelte\` with Logo, Nav, mobile toggle
5. [ ] Create \`Footer.svelte\` with links and copyright
6. [ ] Update \`+layout.svelte\` with Header and Footer
7. [ ] Verify responsive behavior (desktop Nav, mobile menu)
8. [ ] Test navigation and active states

## Git Checkpoint

\`\`\`bash
git add src/lib/components/Header.svelte src/lib/components/Nav.svelte src/lib/components/Footer.svelte src/lib/components/Logo.svelte src/lib/components/MobileMenu.svelte src/routes/+layout.svelte
git commit -m "Add Header, Nav, Footer, Logo, MobileMenu"
\`\`\`

---

**Next up:** Hero & Intro—Hero, StatsBar, GSAP animations.
`;export{n as default};
