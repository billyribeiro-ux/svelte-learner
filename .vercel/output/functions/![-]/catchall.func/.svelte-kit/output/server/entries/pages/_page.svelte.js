import { h as head, c as escape_html, b as attr, e as ensure_array_like, f as stringify } from "../../chunks/index.js";
import { C as CURRICULUM } from "../../chunks/curriculum.js";
function SEO($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      title = "Svelte 5 & SvelteKit Course",
      description = "Learn Svelte 5 and SvelteKit from scratch — from absolute beginner to deploying your first professional marketing site.",
      image,
      url,
      type = "website",
      author
    } = $$props;
    const siteUrl = typeof globalThis !== "undefined" && globalThis.document?.location?.origin ? document.location.origin : "https://svelte-course.example.com";
    const fullUrl = url ? url.startsWith("http") ? url : `${siteUrl}${url}` : siteUrl;
    const fullImage = image ? image.startsWith("http") ? image : `${siteUrl}${image}` : `${siteUrl}/og-image.png`;
    head("ojxrft", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(title)}</title>`);
      });
      $$renderer3.push(`<meta name="description"${attr("content", description)}/> `);
      if (author) {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<meta name="author"${attr("content", author.name)}/> `);
        if (author.url) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<link rel="author"${attr("href", author.url)}/>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]-->`);
      } else {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]--> <link rel="canonical"${attr("href", fullUrl)}/> <meta property="og:type"${attr("content", type)}/> <meta property="og:title"${attr("content", title)}/> <meta property="og:description"${attr("content", description)}/> <meta property="og:url"${attr("content", fullUrl)}/> <meta property="og:image"${attr("content", fullImage)}/> <meta property="og:site_name" content="Svelte Course"/> <meta name="twitter:card" content="summary_large_image"/> <meta name="twitter:title"${attr("content", title)}/> <meta name="twitter:description"${attr("content", description)}/> `);
      if (author) {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<meta name="twitter:creator"${attr("content", author.name)}/>`);
      } else {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]-->`);
    });
  });
}
function _page($$renderer) {
  SEO($$renderer, {
    title: "Svelte 5 & SvelteKit Course",
    description: "Learn Svelte 5 and SvelteKit from scratch — from absolute beginner to deploying your first professional marketing site. Trading-focused examples.",
    author: { name: "Billy Ribeiro" }
  });
  $$renderer.push(`<!----> <div class="home svelte-1uha8ag"><header class="hero svelte-1uha8ag"><h1 class="svelte-1uha8ag">Svelte 5 &amp; SvelteKit Course</h1> <p class="subtitle svelte-1uha8ag">Learn from absolute beginner to deploying your first professional marketing site.
      Trading-focused examples throughout.</p></header> <section class="phases svelte-1uha8ag"><!--[-->`);
  const each_array = ensure_array_like(CURRICULUM);
  for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
    let phase = each_array[$$index_1];
    $$renderer.push(`<div class="phase-card svelte-1uha8ag"><h2 class="svelte-1uha8ag">${escape_html(phase.title)}</h2> <ul class="module-list svelte-1uha8ag"><!--[-->`);
    const each_array_1 = ensure_array_like(phase.modules);
    for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
      let module = each_array_1[$$index];
      $$renderer.push(`<li class="svelte-1uha8ag"><a${attr("href", `/${stringify(phase.id)}/module/${stringify(module.id)}/lesson/${stringify(module.lessons[0].slug)}`)} class="svelte-1uha8ag">${escape_html(module.title)}</a></li>`);
    }
    $$renderer.push(`<!--]--></ul></div>`);
  }
  $$renderer.push(`<!--]--></section> <div class="cta svelte-1uha8ag"><a href="/beginner/module/0/lesson/what-is-programming" class="button svelte-1uha8ag">Start with Lesson 0.1 — What Is Programming?</a> <a href="/intermediate" class="button secondary svelte-1uha8ag">Continue to Intermediate — Upgrade to SaaS</a> <a href="/advanced1" class="button secondary svelte-1uha8ag">Advanced 1 — Real-Time Trading Analytics</a> <a href="/advanced2" class="button secondary svelte-1uha8ag">Advanced 2 — 3D Product Configurator</a></div></div>`);
}
export {
  _page as default
};
