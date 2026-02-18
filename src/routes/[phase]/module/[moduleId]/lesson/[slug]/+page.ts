import { error } from '@sveltejs/kit';
import {
  CURRICULUM,
  getLesson,
  getNextLesson,
  getPrevLesson,
  lessonPath
} from '$lib/data/curriculum';
import type { PageLoad } from './$types';

const contentModules = import.meta.glob<string>('/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: false
});

function contentPath(phaseId: string, moduleId: number, lessonSlug: string): string {
  const rel = `content/${phaseId}/module-${moduleId}/${lessonSlug}.md`;
  return rel;
}

export const load: PageLoad = async ({ params }) => {
  const phaseId = params.phase;
  const moduleId = parseInt(params.moduleId, 10);
  const slug = params.slug;

  if (isNaN(moduleId)) throw error(404, 'Not found');

  const phaseData = CURRICULUM.find((p) => p.id === phaseId);
  const moduleData = phaseData?.modules.find((m) => m.id === moduleId);
  const lessonIndex = moduleData?.lessons.findIndex((l) => l.slug === slug) ?? -1;
  const found = getLesson(phaseId, moduleId, lessonIndex);
  if (!found) throw error(404, 'Lesson not found');

  const { phase, module, lesson } = found;
  const relPath = contentPath(phaseId, moduleId, slug);
  const loader =
    contentModules[relPath] ??
    contentModules['/' + relPath] ??
    contentModules[relPath.replace(/^content\//, '/content/')];

  let content = '';
  if (loader) {
    content = await loader();
  }

  const next = getNextLesson(phaseId, moduleId, lessonIndex);
  const prev = getPrevLesson(phaseId, moduleId, lessonIndex);

  const nextLesson =
    next &&
    CURRICULUM.find((p) => p.id === next.phaseId)?.modules
      .find((m) => m.id === next.moduleId)
      ?.lessons[next.lessonIndex];

  const prevLesson =
    prev &&
    CURRICULUM.find((p) => p.id === prev.phaseId)?.modules
      .find((m) => m.id === prev.moduleId)
      ?.lessons[prev.lessonIndex];

  return {
    phase,
    module,
    lesson,
    lessonIndex,
    content,
    next: next
      ? {
          href: lessonPath(next.phaseId, next.moduleId, next.lessonIndex),
          ...next,
          lessonTitle: nextLesson?.title
        }
      : null,
    prev: prev
      ? {
          href: lessonPath(prev.phaseId, prev.moduleId, prev.lessonIndex),
          ...prev,
          lessonTitle: prevLesson?.title
        }
      : null
  };
};
