<script lang="ts">
  import { CURRICULUM } from '$lib/data/curriculum';
  import SEO from '$lib/components/SEO.svelte';
</script>

<SEO
  title="Svelte 5 & SvelteKit Course"
  description="Learn Svelte 5 and SvelteKit from scratch — from absolute beginner to deploying your first professional marketing site. Trading-focused examples."
  author={{ name: 'Billy Ribeiro' }}
/>

<div class="home">
  <header class="hero">
    <h1>Svelte 5 & SvelteKit Course</h1>
    <p class="subtitle">
      Learn from absolute beginner to deploying your first professional marketing site.
      Trading-focused examples throughout.
    </p>
  </header>
  <section class="phases">
    {#each CURRICULUM as phase (phase.id)}
      <div class="phase-card">
        <h2>{phase.title}</h2>
        <ul class="module-list">
          {#each phase.modules as module (module.id)}
            <li>
              <a href="/{phase.id}/module/{module.id}/lesson/{module.lessons[0].slug}">
                {module.title}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    {/each}
  </section>
  <div class="cta">
    <a href="/beginner/module/0/lesson/what-is-programming" class="button">Start with Lesson 0.1 — What Is Programming?</a>
    <a href="/intermediate" class="button secondary">Continue to Intermediate — Upgrade to SaaS</a>
    <a href="/advanced1" class="button secondary">Advanced 1 — Real-Time Trading Analytics</a>
    <a href="/advanced2" class="button secondary">Advanced 2 — 3D Product Configurator</a>
  </div>
</div>

<style>
  .home {
    max-width: 48rem;
    margin: 0 auto;
    padding: var(--space-12) var(--space-6);
  }

  .hero {
    margin-bottom: var(--space-12);
  }

  .hero h1 {
    font-size: 2.25rem;
    font-weight: 700;
    margin-bottom: var(--space-4);
    line-height: 1.2;
  }

  .subtitle {
    font-size: 1.125rem;
    color: var(--text-secondary);
    line-height: 1.6;
  }

  .phases {
    margin-bottom: var(--space-10);
  }

  .phase-card {
    margin-bottom: var(--space-8);
  }

  .phase-card h2 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: var(--space-4);
    color: var(--text-primary);
  }

  .module-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .module-list li {
    margin-bottom: var(--space-2);
  }

  .module-list a {
    color: var(--accent);
    text-decoration: none;
  }

  .module-list a:hover {
    text-decoration: underline;
  }

  .cta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    justify-content: center;
  }

  .button {
    display: inline-block;
    padding: var(--space-3) var(--space-6);
    background: var(--accent);
    color: white;
    font-weight: 600;
    text-decoration: none;
    border-radius: 8px;
    transition: background 0.2s ease;
  }

  .button:hover {
    background: var(--accent-hover);
  }

  .button.secondary {
    background: var(--bg-secondary);
    color: var(--text-primary);
    border: 1px solid var(--border);
  }

  .button.secondary:hover {
    background: var(--bg-tertiary);
  }
</style>
