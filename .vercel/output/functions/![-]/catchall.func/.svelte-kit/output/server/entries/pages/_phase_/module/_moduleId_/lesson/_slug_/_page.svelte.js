import { b as attr, c as escape_html, a as attr_class, e as ensure_array_like, f as stringify, s as store_get, d as unsubscribe_stores } from "../../../../../../../chunks/index.js";
import "@sveltejs/kit/internal";
import "../../../../../../../chunks/exports.js";
import "../../../../../../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../../../../../../chunks/root.js";
import "../../../../../../../chunks/state.svelte.js";
import { p as progressStore } from "../../../../../../../chunks/progress.js";
import { marked } from "marked";
function html(value) {
  var html2 = String(value ?? "");
  var open = "<!---->";
  return open + html2 + "<!---->";
}
function CodeBlock($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      code,
      language = "text",
      filename,
      diff = false,
      highlightLines = []
    } = $$props;
    const lines = code.split("\n");
    $$renderer2.push(`<div class="code-block svelte-1e06m8e"${attr("data-diff", diff)}><div class="header svelte-1e06m8e">`);
    if (filename) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<span class="filename svelte-1e06m8e">${escape_html(filename)}</span>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <button type="button" class="copy-btn svelte-1e06m8e" aria-label="Copy code to clipboard">${escape_html("Copy")}</button></div> <pre class="code svelte-1e06m8e"><code${attr_class(`language-${stringify(language)}`, "svelte-1e06m8e")}><!--[-->`);
    const each_array = ensure_array_like(lines);
    for (let i = 0, $$length = each_array.length; i < $$length; i++) {
      let line = each_array[i];
      $$renderer2.push(`<span${attr_class("line svelte-1e06m8e", void 0, { "line-highlight": highlightLines.includes(i + 1) })}>${escape_html(line || " ")}</span>
`);
    }
    $$renderer2.push(`<!--]--></code></pre></div>`);
  });
}
function TerminalBlock($$renderer, $$props) {
  let { command, output = "", prompt = "$" } = $$props;
  $$renderer.push(`<div class="terminal-block svelte-dcl78h" role="region" aria-label="Terminal command"><div class="header svelte-dcl78h"><span class="label svelte-dcl78h">Terminal</span> <button type="button" class="copy-btn svelte-dcl78h" aria-label="Copy command to clipboard">${escape_html("Copy")}</button></div> <div class="content svelte-dcl78h"><div class="command-line svelte-dcl78h"><span class="prompt svelte-dcl78h">${escape_html(prompt)}</span> <span class="command">${escape_html(command)}</span></div> `);
  if (output) {
    $$renderer.push("<!--[-->");
    $$renderer.push(`<pre class="output svelte-dcl78h">${escape_html(output)}</pre>`);
  } else {
    $$renderer.push("<!--[!-->");
  }
  $$renderer.push(`<!--]--></div></div>`);
}
function MarkdownRenderer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { content } = $$props;
    const segments = parseSegments(content);
    function parseSegments(text) {
      const result = [];
      const fence = /^```(\w*)\s*(.*?)\s*$/;
      let remaining = text;
      while (remaining.length > 0) {
        const match = remaining.match(/^```/m);
        if (!match || match.index === void 0) {
          result.push({ type: "markdown", content: remaining });
          break;
        }
        const before = remaining.slice(0, match.index);
        if (before.trim()) {
          result.push({ type: "markdown", content: before });
        }
        remaining = remaining.slice(match.index);
        const headMatch = remaining.match(fence);
        if (!headMatch) {
          result.push({ type: "markdown", content: remaining });
          break;
        }
        const lang = headMatch[1] || "text";
        const meta = headMatch[2]?.trim() || "";
        remaining = remaining.slice(headMatch[0].length);
        const endMatch = remaining.match(/^```/m);
        if (!endMatch || endMatch.index === void 0) {
          result.push({ type: "markdown", content: remaining });
          break;
        }
        const code = remaining.slice(0, endMatch.index).trimEnd();
        remaining = remaining.slice(endMatch.index + 3);
        result.push({ type: "code", code, lang, meta });
      }
      return result;
    }
    function parseMeta(meta) {
      const filenameMatch = meta.match(/filename=["']([^"']+)["']/);
      const highlightMatch = meta.match(/highlight=([\d,\s]+)/);
      return {
        filename: filenameMatch?.[1],
        highlight: highlightMatch ? highlightMatch[1].split(",").map((n) => parseInt(n.trim(), 10)).filter((n) => !isNaN(n)) : void 0
      };
    }
    $$renderer2.push(`<div class="markdown svelte-1fegv8i"><!--[-->`);
    const each_array = ensure_array_like(segments);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let segment = each_array[$$index];
      if (segment.type === "markdown") {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`${html(marked.parse(segment.content))}`);
      } else {
        $$renderer2.push("<!--[!-->");
        if (segment.lang === "terminal" || segment.lang === "bash" || segment.lang === "sh") {
          $$renderer2.push("<!--[-->");
          const lines = segment.code.split("\n");
          const cmdLine = lines.find((l) => /^[\$%>]/.test(l)) ?? lines[0];
          const prompt = cmdLine?.match(/^[\$%>]+/)?.[0] ?? "$";
          const command = (cmdLine ?? "").replace(/^[\$%>]\s*/, "");
          const output = lines.filter((l) => !/^[\$%>]/.test(l)).join("\n").trim();
          TerminalBlock($$renderer2, { command, output: output || void 0, prompt });
        } else {
          $$renderer2.push("<!--[!-->");
          const { filename, highlight } = parseMeta(segment.meta ?? "");
          CodeBlock($$renderer2, {
            code: segment.code,
            language: segment.lang || "text",
            filename,
            highlightLines: highlight ?? []
          });
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let { data } = $$props;
    $$renderer2.push(`<div class="lesson-page svelte-1bd96zy"><nav class="breadcrumbs svelte-1bd96zy" aria-label="Breadcrumb"><a href="/" class="svelte-1bd96zy">Home</a> <span class="sep svelte-1bd96zy">/</span> <a href="/beginner" class="svelte-1bd96zy">${escape_html(data.phase.title)}</a> <span class="sep svelte-1bd96zy">/</span> <span>${escape_html(data.module.title)}</span> <span class="sep svelte-1bd96zy">/</span> <span aria-current="page">${escape_html(data.lesson.title)}</span></nav> <article class="lesson-article"><header class="lesson-header svelte-1bd96zy"><h1 class="svelte-1bd96zy">${escape_html(data.lesson.title)}</h1> <div class="actions svelte-1bd96zy"><button type="button" class="complete-btn svelte-1bd96zy"${attr("aria-pressed", store_get($$store_subs ??= {}, "$progressStore", progressStore)[data.phase.id]?.[String(data.module.id)]?.[data.lesson.slug])} aria-label="Mark lesson as complete">${escape_html(store_get($$store_subs ??= {}, "$progressStore", progressStore)[data.phase.id]?.[String(data.module.id)]?.[data.lesson.slug] ? "✓ Complete" : "Mark complete")}</button></div></header> `);
    if (data.content) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="lesson-body svelte-1bd96zy">`);
      MarkdownRenderer($$renderer2, { content: data.content });
      $$renderer2.push(`<!----></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<p class="coming-soon svelte-1bd96zy">This lesson is coming soon. Check back later.</p>`);
    }
    $$renderer2.push(`<!--]--> <nav class="lesson-nav svelte-1bd96zy" aria-label="Lesson navigation">`);
    if (data.prev) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<a${attr("href", data.prev.href)} class="nav-prev svelte-1bd96zy">← Previous: ${escape_html(data.prev.lessonTitle ?? "Lesson")}</a>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<span class="nav-prev disabled svelte-1bd96zy">← Previous</span>`);
    }
    $$renderer2.push(`<!--]--> `);
    if (data.next) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<a${attr("href", data.next.href)} class="nav-next svelte-1bd96zy">Next: ${escape_html(data.next.lessonTitle ?? "Lesson")} →</a>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<span class="nav-next disabled svelte-1bd96zy">Next →</span>`);
    }
    $$renderer2.push(`<!--]--></nav></article></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _page as default
};
