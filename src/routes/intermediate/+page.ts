import { redirect } from '@sveltejs/kit';
import { CURRICULUM } from '$lib/data/curriculum';
import type { PageLoad } from './$types';

export const load: PageLoad = () => {
  const phase = CURRICULUM.find((p) => p.id === 'intermediate');
  const firstModule = phase?.modules[0];
  const firstLesson = firstModule?.lessons[0];
  if (firstLesson && firstModule && phase) {
    throw redirect(302, `/${phase.id}/module/${firstModule.id}/lesson/${firstLesson.slug}`);
  }
  throw redirect(302, '/');
};
