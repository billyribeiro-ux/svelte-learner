import { ac as bind_props } from "../../../chunks/index.js";
import { redirect } from "@sveltejs/kit";
import { C as CURRICULUM } from "../../../chunks/curriculum.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const load = () => {
      const phase = CURRICULUM.find((p) => p.id === "beginner");
      const firstLesson = phase?.modules[0]?.lessons[0];
      if (firstLesson && phase) {
        throw redirect(302, `/beginner/module/${phase.modules[0].id}/lesson/${firstLesson.slug}`);
      }
      throw redirect(302, "/");
    };
    $$renderer2.push(`<p>Redirecting...</p>`);
    bind_props($$props, { load });
  });
}
export {
  _page as default
};
