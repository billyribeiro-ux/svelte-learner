<script lang="ts">
  import { redirect } from '@sveltejs/kit';
  import { CURRICULUM } from '$lib/data/curriculum';
  import type { PageLoad } from './$types';

  export const load: PageLoad = () => {
    const phase = CURRICULUM.find((p) => p.id === 'beginner');
    const firstLesson = phase?.modules[0]?.lessons[0];
    if (firstLesson && phase) {
      throw redirect(302, `/beginner/module/${phase.modules[0].id}/lesson/${firstLesson.slug}`);
    }
    throw redirect(302, '/');
  };
</script>

<p>Redirecting...</p>
