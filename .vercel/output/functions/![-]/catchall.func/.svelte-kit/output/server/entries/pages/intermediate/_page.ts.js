import { redirect } from "@sveltejs/kit";
import { C as CURRICULUM } from "../../../chunks/curriculum.js";
const load = () => {
  const phase = CURRICULUM.find((p) => p.id === "intermediate");
  const firstModule = phase?.modules[0];
  const firstLesson = firstModule?.lessons[0];
  if (firstLesson && firstModule && phase) {
    throw redirect(302, `/${phase.id}/module/${firstModule.id}/lesson/${firstLesson.slug}`);
  }
  throw redirect(302, "/");
};
export {
  load
};
