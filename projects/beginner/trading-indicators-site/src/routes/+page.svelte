<script lang="ts">
  import { indicators } from '$lib/data/indicators';
</script>

<main style="padding: var(--space-8); max-width: 64rem; margin: 0 auto;">
  <h1 style="font-size: var(--text-3xl); margin-bottom: var(--space-4);">
    Smarter Trading Starts Here
  </h1>
  <p style="color: var(--color-text-muted); margin-bottom: var(--space-8);">
    Professional technical analysis indicators for serious traders.
  </p>
  <section>
    <h2 style="font-size: var(--text-xl); margin-bottom: var(--space-4);">Indicators</h2>
    <ul style="list-style: none; padding: 0;">
      {#each indicators as indicator}
        <li style="padding: var(--space-4); border: 1px solid #e2e8f0; border-radius: var(--radius-md); margin-bottom: var(--space-4);">
          <h3 style="margin: 0 0 var(--space-2);">{indicator.name}</h3>
          <p style="margin: 0 0 var(--space-2); color: var(--color-text-muted);">{indicator.tagline}</p>
          <p style="margin: 0; font-weight: 600; color: var(--color-primary);">${indicator.price}</p>
        </li>
      {/each}
    </ul>
  </section>
</main>
