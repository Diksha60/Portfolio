import "server-only";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSanitize from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import type { Root, Element } from "hast";
import type { TocItem } from "@/types";

/** Collects h2/h3 headings (after slug ids are assigned) into a table of contents. */
function rehypeCollectToc(toc: TocItem[]) {
  return () => (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if ((node.tagName === "h2" || node.tagName === "h3") && typeof node.properties?.id === "string") {
        toc.push({ id: node.properties.id, text: toString(node), depth: node.tagName === "h2" ? 2 : 3 });
      }
    });
  };
}

/** External links open safely in a new tab. */
function rehypeExternalLinks() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      const href = node.properties?.href;
      if (node.tagName === "a" && typeof href === "string" && /^https?:\/\//.test(href)) {
        node.properties.target = "_blank";
        node.properties.rel = ["noopener", "noreferrer"];
      }
    });
  };
}

/**
 * Markdown (GFM) → sanitized HTML. Raw HTML in the source is dropped, so
 * admin-authored content can never inject scripts. Code blocks get
 * syntax highlighting with a light and a dark theme.
 */
export async function renderMarkdown(source: string): Promise<{ html: string; toc: TocItem[] }> {
  const toc: TocItem[] = [];
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSanitize)
    .use(rehypeSlug)
    .use(rehypeCollectToc(toc))
    .use(rehypeExternalLinks)
    .use(rehypePrettyCode, {
      theme: { light: "github-light-high-contrast", dark: "github-dark-dimmed" },
      keepBackground: false,
    })
    .use(rehypeStringify)
    .process(source);
  return { html: String(file), toc };
}

/** Cached by source text — identical markdown is only rendered once. */
export async function renderMarkdownCached(source: string): Promise<{ html: string; toc: TocItem[] }> {
  "use cache";
  const { cacheLife } = await import("next/cache");
  cacheLife("max");
  return renderMarkdown(source);
}
