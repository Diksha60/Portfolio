import type { PostCard } from "@/types";
import { toneFor } from "@/constants/tones";
import { cn, formatDate } from "@/lib/utils";

export function PostMeta({ post, className }: { post: Pick<PostCard, "publishedAt" | "readingTime" | "category">; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted", className)}>
      {post.category ? (
        <span data-tone={toneFor(post.category.name)} className="rounded-full bg-tone px-3 py-1 font-medium text-paper">
          {post.category.name}
        </span>
      ) : null}
      {post.publishedAt ? <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> : null}
      <span>{post.readingTime} min read</span>
    </p>
  );
}
