import type { PostCard } from "@/types";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function PostMeta({ post, className }: { post: Pick<PostCard, "publishedAt" | "readingTime" | "category">; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted", className)}>
      {post.publishedAt ? <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> : null}
      {post.category ? (
        <>
          <span aria-hidden className="text-rule-strong">/</span>
          <span className="text-accent">{post.category.name}</span>
        </>
      ) : null}
      <span aria-hidden className="text-rule-strong">/</span>
      <span>{post.readingTime} min read</span>
    </p>
  );
}
