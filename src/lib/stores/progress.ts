import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';

const STORAGE_KEY = 'svelte-course-progress';

export type ProgressState = {
  [phaseId: string]: {
    [moduleId: string]: {
      [lessonSlug: string]: boolean;
    };
  };
};

function loadProgress(): ProgressState {
  if (!browser) return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressState;
    return parsed ?? {};
  } catch {
    return {};
  }
}

function saveProgress(state: ProgressState): void {
  if (!browser) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Quota exceeded or private mode
  }
}

function createProgressStore() {
  const { subscribe, set, update } = writable<ProgressState>(loadProgress());

  return {
    subscribe,
    markComplete: (phaseId: string, moduleId: number, lessonSlug: string) => {
      update((state) => {
        const next = { ...state };
        if (!next[phaseId]) next[phaseId] = {};
        if (!next[phaseId][String(moduleId)]) next[phaseId][String(moduleId)] = {};
        next[phaseId][String(moduleId)][lessonSlug] = true;
        saveProgress(next);
        return next;
      });
    },
    markIncomplete: (phaseId: string, moduleId: number, lessonSlug: string) => {
      update((state) => {
        const next = { ...state };
        if (next[phaseId]?.[String(moduleId)]?.[lessonSlug]) {
          delete next[phaseId][String(moduleId)][lessonSlug];
          if (Object.keys(next[phaseId][String(moduleId)]).length === 0) {
            delete next[phaseId][String(moduleId)];
          }
          if (Object.keys(next[phaseId]).length === 0) {
            delete next[phaseId];
          }
          saveProgress(next);
        }
        return next;
      });
    },
    toggle: (phaseId: string, moduleId: number, lessonSlug: string) => {
      update((state) => {
        const isComplete = state[phaseId]?.[String(moduleId)]?.[lessonSlug] ?? false;
        const next = { ...state };
        if (!next[phaseId]) next[phaseId] = {};
        if (!next[phaseId][String(moduleId)]) next[phaseId][String(moduleId)] = {};
        next[phaseId][String(moduleId)][lessonSlug] = !isComplete;
        saveProgress(next);
        return next;
      });
    },
    reset: () => {
      set({});
      saveProgress({});
    }
  };
}

export const progressStore = createProgressStore();

export function isLessonComplete(
  state: ProgressState,
  phaseId: string,
  moduleId: number,
  lessonSlug: string
): boolean {
  return state[phaseId]?.[String(moduleId)]?.[lessonSlug] ?? false;
}

export function moduleProgress(
  state: ProgressState,
  phaseId: string,
  moduleId: number,
  lessonCount: number
): { completed: number; total: number } {
  const completed = Object.keys(state[phaseId]?.[String(moduleId)] ?? {}).length;
  return { completed, total: lessonCount };
}
