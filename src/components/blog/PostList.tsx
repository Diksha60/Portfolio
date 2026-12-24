import Link from "next/link";
import type { PostCard } from "@/types";
import { toneFor } from "@/constants/tones";
import { Img } from "@/components/ui/Img";
import { PostMeta } from "./PostMeta";

/** Lead article: wide cover with headline below. */
export function LeadPost({
  post,
  headingLevel = "h3",
  priority = false,
}: {
  post: PostCard;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}) {
  const H = headingLevel;
  return (
    <article data-tone={toneFor(post.category?.name)} className="group relative">
      {post.cover?.url ? (
        <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-surface">
          <Img
            src={post.cover.url}
            alt={post.cover.alt || ""}
            fill
            sizes="(min-width: 768px) 55vw, 100vw"
            preload={priority}
            className="object-cover transition-transform duration-[1.2s] ease-out-quart group-hover:scale-[1.03]"
          />
        </div>
      ) : null}
      <PostMeta post={post} className="mt-6" />
      <H className="mt-3 font-display text-display-sm text-ink">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-[''] transition-colors group-hover:text-tone">
          {post.title}
        </Link>
      </H>
      <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted">{post.excerpt}</p>
    </article>
  );
}

/** Compact index row: no image, text-led. */
export function PostRow({ post, headingLevel = "h3" }: { post: PostCard; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article data-tone={toneFor(post.category?.name)} className="group relative border-b border-rule py-7 first:pt-0">
      <PostMeta post={post} />
      <H className="mt-2 text-xl leading-snug font-semibold tracking-tight text-ink">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-[''] transition-colors group-hover:text-tone">
          {post.title}
        </Link>
      </H>
      <p className="mt-2 line-clamp-2 text-base leading-relaxed text-muted">{post.excerpt}</p>
    </article>
  );
}
