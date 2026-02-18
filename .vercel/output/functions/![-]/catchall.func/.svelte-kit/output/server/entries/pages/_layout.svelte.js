import { g as getContext, a as attr_class, b as attr, e as ensure_array_like, c as escape_html, s as store_get, d as unsubscribe_stores } from "../../chunks/index.js";
import { w as writable } from "../../chunks/exports.js";
import "@sveltejs/kit/internal";
import "../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../chunks/root.js";
import "../../chunks/state.svelte.js";
import { C as CURRICULUM } from "../../chunks/curriculum.js";
import { i as isLessonComplete, p as progressStore } from "../../chunks/progress.js";
function loadTheme() {
  return "system";
}
function createThemeStore() {
  const { subscribe, set, update } = writable(loadTheme());
  return {
    subscribe,
    set: (theme) => {
      set(theme);
    },
    init: () => {
    }
  };
}
const themeStore = createThemeStore();
const getStores = () => {
  const stores$1 = getContext("__svelte__");
  return {
    /** @type {typeof page} */
    page: {
      subscribe: stores$1.page.subscribe
    },
    /** @type {typeof navigating} */
    navigating: {
      subscribe: stores$1.navigating.subscribe
    },
    /** @type {typeof updated} */
    updated: stores$1.updated
  };
};
const page = {
  subscribe(fn) {
    const store = getStores().page;
    return store.subscribe(fn);
  }
};
function Sidebar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let { open = false, onClose } = $$props;
    function href(phaseId, moduleId, lessonSlug) {
      return `/${phaseId}/module/${moduleId}/lesson/${lessonSlug}`;
    }
    function isActive(phaseId, moduleId, lessonSlug) {
      const p = store_get($$store_subs ??= {}, "$page", page);
      return p.url.pathname === href(phaseId, moduleId, lessonSlug);
    }
    $$renderer2.push(`<aside${attr_class("sidebar svelte-129hoe0", void 0, { "open": open })}${attr("data-open", open)} aria-label="Course navigation"><div class="sidebar-inner svelte-129hoe0"><div class="brand svelte-129hoe0"><a href="/" class="svelte-129hoe0">Svelte Course</a></div> <nav class="nav"><!--[-->`);
    const each_array = ensure_array_like(CURRICULUM);
    for (let $$index_2 = 0, $$length = each_array.length; $$index_2 < $$length; $$index_2++) {
      let phase = each_array[$$index_2];
      $$renderer2.push(`<div class="phase"><h2 class="phase-title svelte-129hoe0">${escape_html(phase.title)}</h2> <!--[-->`);
      const each_array_1 = ensure_array_like(phase.modules);
      for (let $$index_1 = 0, $$length2 = each_array_1.length; $$index_1 < $$length2; $$index_1++) {
        let module = each_array_1[$$index_1];
        $$renderer2.push(`<div class="module"><h3 class="module-title svelte-129hoe0">${escape_html(module.title)}</h3> <ul class="lessons svelte-129hoe0"><!--[-->`);
        const each_array_2 = ensure_array_like(module.lessons);
        for (let i = 0, $$length3 = each_array_2.length; i < $$length3; i++) {
          let lesson = each_array_2[i];
          const lessonHref = href(phase.id, module.id, lesson.slug);
          const complete = isLessonComplete(store_get($$store_subs ??= {}, "$progressStore", progressStore), phase.id, module.id, lesson.slug);
          const active = isActive(phase.id, module.id, lesson.slug);
          $$renderer2.push(`<li${attr_class("lesson svelte-129hoe0", void 0, { "active": active })}><a${attr("href", lessonHref)}${attr_class("lesson-link svelte-129hoe0", void 0, { "complete": complete })}${attr("aria-current", active ? "page" : void 0)}><span class="lesson-num svelte-129hoe0">${escape_html(i + 1)}</span> `);
          if (complete) {
            $$renderer2.push("<!--[-->");
            $$renderer2.push(`<span class="check svelte-129hoe0" aria-hidden="true">✓</span>`);
          } else {
            $$renderer2.push("<!--[!-->");
          }
          $$renderer2.push(`<!--]--> <span class="lesson-title svelte-129hoe0">${escape_html(lesson.title)}</span></a></li>`);
        }
        $$renderer2.push(`<!--]--></ul></div>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></nav></div> `);
    if (onClose && open) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<button type="button" class="overlay svelte-129hoe0" aria-label="Close navigation"></button>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></aside>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let { children } = $$props;
    let sidebarOpen = false;
    $$renderer2.push(`<a href="#main" class="skip-link">Skip to main content</a> <div class="app svelte-12qhfyh">`);
    Sidebar($$renderer2, { open: sidebarOpen, onClose: () => sidebarOpen = false });
    $$renderer2.push(`<!----> <main id="main" class="main svelte-12qhfyh"><header class="top-bar svelte-12qhfyh"><button type="button" class="menu-btn mobile-only svelte-12qhfyh" aria-label="Open navigation"><span class="menu-icon" aria-hidden="true">☰</span></button> <button type="button" class="theme-btn svelte-12qhfyh" aria-label="Toggle theme" title="Cycle theme (light / dark / system)"><span aria-hidden="true">${escape_html(store_get($$store_subs ??= {}, "$themeStore", themeStore) === "dark" ? "🌙" : store_get($$store_subs ??= {}, "$themeStore", themeStore) === "light" ? "☀️" : "💻")}</span></button></header> `);
    children($$renderer2);
    $$renderer2.push(`<!----></main></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _layout as default
};
