import { renderMarkdownCached } from "@/lib/markdown";
import { cn } from "@/lib/utils";

/** Server-rendered, sanitized markdown. */
export async function Prose({ source, className }: { source: string; className?: string }) {
  if (!source.trim()) return null;
  const { html } = await renderMarkdownCached(source);
  return <div className={cn("prose-notes", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
