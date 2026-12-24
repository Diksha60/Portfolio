"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";
import type { CategoryDTO, PostCard } from "@/types";
import { cn } from "@/lib/utils";
import { Img } from "@/components/ui/Img";
import { PostMeta } from "./PostMeta";

export function PostIndexRow({ post }: { post: PostCard }) {
  return (
    <article className="group relative grid gap-4 border-b border-rule py-8 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <PostMeta post={post} className="md:flex-col md:items-start md:gap-1.5 [&>[aria-hidden]]:md:hidden" />
      </div>
      <div className="md:col-span-6">
        <h2 className="font-display text-2xl leading-tight text-ink transition-colors group-hover:text-accent md:text-[1.9rem]">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{post.excerpt}</p>
      </div>
      {post.cover?.url ? (
        <div className="relative hidden aspect-[4/3] overflow-hidden border border-rule bg-surface md:col-span-3 md:block">
          <Img
            src={post.cover.url}
            alt={post.cover.alt || ""}
            fill
            sizes="25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
      ) : null}
    </article>
  );
}

export function BlogExplorer({ posts, categories }: { posts: PostCard[]; categories: CategoryDTO[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const q = useDeferredValue(query).trim().toLowerCase();
  const category = params.get("category") ?? "";
  const used = categories.filter((c) => posts.some((p) => p.category?.slug === c.slug));

  const filtered = posts.filter(
    (p) =>
      (!category || p.category?.slug === category) &&
      (!q || `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(q)),
  );

  function selectCategory(slug: string) {
    const next = new URLSearchParams(params.toString());
    if (slug) next.set("category", slug);
    else next.delete("category");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-rule py-5 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {[{ slug: "", name: "All" }, ...used].map((c) => (
            <button
              key={c.slug || "all"}
              type="button"
              aria-pressed={category === c.slug}
              onClick={() => selectCategory(c.slug)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                category === c.slug ? "border-ink bg-ink text-paper" : "border-rule text-ink-soft hover:border-ink",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
        <label className="relative md:w-72">
          <span className="sr-only">Search articles</span>
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles"
            className="h-10 w-full rounded-sm border border-rule bg-transparent pr-3 pl-9 text-sm placeholder:text-muted focus:border-ink focus:outline-none"
          />
        </label>
      </div>
      <p role="status" aria-live="polite" className="mt-5 font-mono text-xs text-muted">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"}
      </p>
      <div className="mt-4">
        {filtered.length ? (
          filtered.map((p) => <PostIndexRow key={p.id} post={p} />)
        ) : (
          <p className="py-20 text-center text-muted">No articles match that search.</p>
        )}
      </div>
    </div>
  );
}
