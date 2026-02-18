import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export type Theme = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'svelte-course-theme';

function loadTheme(): Theme {
  if (!browser) return 'system';
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
  return 'system';
}

function applyTheme(theme: Theme): void {
  if (!browser) return;
  const root = document.documentElement;
  if (theme === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  } else {
    root.setAttribute('data-theme', theme);
  }
}

function createThemeStore() {
  const { subscribe, set, update } = writable<Theme>(loadTheme());

  return {
    subscribe,
    set: (theme: Theme) => {
      set(theme);
      if (browser) {
        localStorage.setItem(STORAGE_KEY, theme);
        applyTheme(theme);
      }
    },
    init: () => {
      if (browser) {
        applyTheme(loadTheme());
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
          const current = loadTheme();
          if (current === 'system') applyTheme('system');
        });
      }
    }
  };
}

export const themeStore = createThemeStore();
