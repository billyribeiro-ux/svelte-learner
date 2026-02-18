import { w as writable } from "./exports.js";
function loadProgress() {
  return {};
}
function createProgressStore() {
  const { subscribe, set, update } = writable(loadProgress());
  return {
    subscribe,
    markComplete: (phaseId, moduleId, lessonSlug) => {
      update((state) => {
        const next = { ...state };
        if (!next[phaseId]) next[phaseId] = {};
        if (!next[phaseId][String(moduleId)]) next[phaseId][String(moduleId)] = {};
        next[phaseId][String(moduleId)][lessonSlug] = true;
        return next;
      });
    },
    markIncomplete: (phaseId, moduleId, lessonSlug) => {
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
        }
        return next;
      });
    },
    toggle: (phaseId, moduleId, lessonSlug) => {
      update((state) => {
        const isComplete = state[phaseId]?.[String(moduleId)]?.[lessonSlug] ?? false;
        const next = { ...state };
        if (!next[phaseId]) next[phaseId] = {};
        if (!next[phaseId][String(moduleId)]) next[phaseId][String(moduleId)] = {};
        next[phaseId][String(moduleId)][lessonSlug] = !isComplete;
        return next;
      });
    },
    reset: () => {
      set({});
    }
  };
}
const progressStore = createProgressStore();
function isLessonComplete(state, phaseId, moduleId, lessonSlug) {
  return state[phaseId]?.[String(moduleId)]?.[lessonSlug] ?? false;
}
export {
  isLessonComplete as i,
  progressStore as p
};
