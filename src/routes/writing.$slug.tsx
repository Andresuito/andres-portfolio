import type { MarkdownExtension, UrlTransform } from "@tanstack/markdown";
import { renderHtml } from "@tanstack/markdown/html";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { seo } from "@/lib/utils/seo";

const glob = (files: Record<string, unknown>) => files as Record<string, string>;
const posts = glob(
  import.meta.glob("/src/content/*.md", { query: "?raw", import: "default", eager: true }),
);
const diagrams = glob(
  import.meta.glob("/src/content/diagrams/*.svg", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
);

// Same hand-drawn underline as the <Ink> component, as a string because the renderer emits HTML.
const INK = `<svg class="ink-lines" viewBox="0 0 100 12" fill="none" aria-hidden="true"><path d="M2 7C23 3 57 3 98 5"/><path d="M12 11C38 7 65 7 89 8"/></svg>`;

// `![alt](diagram:name)` inlines src/content/diagrams/name.svg, so it inherits the page font.
const site: MarkdownExtension = {
  name: "site",
  renderHtml(node, { renderInline }) {
    if (node.type === "image" && node.src.startsWith("diagram:")) {
      const svg = diagrams[`/src/content/diagrams/${node.src.slice(8)}.svg`];
      const alt = node.alt.replaceAll('"', "&quot;");
      return `<span class="diagram">${svg.replace('role="img"', `role="img" aria-label="${alt}"`)}</span>`;
    }
    if (node.type === "heading" && node.depth === 1) {
      return `<h1><span class="ink">${node.children.map(renderInline).join("")}${INK}</span></h1>`;
    }
  },
};
// The default URL policy drops unknown schemes, so let our own diagram scheme through.
const urlTransform: UrlTransform = (url, kind, defaultUrl) =>
  kind === "image" && url.startsWith("diagram:") ? url : defaultUrl;

export const Route = createFileRoute("/writing/$slug")({
  // The posts ship in the bundle, so they never go stale.
  staleTime: Infinity,
  preloadStaleTime: Infinity,
  loader: ({ params }) => {
    const md = posts[`/src/content/${params.slug}.md`];
    if (!md) throw notFound();
    return {
      title: md.match(/^# (.+)/)?.[1] ?? params.slug,
      html: renderHtml(md, { extensions: [site], urlTransform }),
    };
  },
  head: ({ loaderData, params }) =>
    seo({
      title: `${loaderData?.title} | Andrés b.r`,
      url: `https://andresbr.com/writing/${params.slug}`,
    }),
  component: Post,
});

function Post() {
  const { html } = Route.useLoaderData();

  return (
    <main className="portfolio portfolio-post">
      <Link to="/" className="text-small back-link">
        ← andrés b.r
      </Link>
      <article className="post" dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}
