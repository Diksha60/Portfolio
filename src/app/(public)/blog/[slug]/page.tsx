import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getPublishedPosts, getPublishedPostSlugs } from "@/services/posts";
import { getProfile } from "@/services/profile";
import { renderMarkdownCached } from "@/lib/markdown";
import { buildMetadata, blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Img } from "@/components/ui/Img";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PostMeta } from "@/components/blog/PostMeta";
import { PostRow } from "@/components/blog/PostList";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { ShareLinks } from "@/components/blog/ShareLinks";
import type { PostCard } from "@/types";

const PLACEHOLDER_SLUG = "__none__";

export async function generateStaticParams() {
  const slugs = await getPublishedPostSlugs();
  return slugs.length ? slugs.map(({ slug }) => ({ slug })) : [{ slug: PLACEHOLDER_SLUG }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  return buildMetadata({
    title: post.seo.title || post.title,
    description: post.seo.description || post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.seo.ogImage || post.cover?.url || null,
    imageAlt: post.cover?.alt || post.title,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    tags: post.tags,
  });
}

function relatedPosts(all: PostCard[], current: { slug: string; tags: string[]; category: { slug: string } | null }) {
  return all
    .filter((p) => p.slug !== current.slug)
    .map((p) => ({
      p,
      score:
        (p.category?.slug && p.category.slug === current.category?.slug ? 3 : 0) +
        p.tags.filter((t) => current.tags.includes(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.p);
}

/**
 * Blocks on params (rather than streaming behind Suspense) so that unknown or
 * deleted slugs return a real HTTP 404 instead of a soft 404. Known slugs are
 * prerendered by generateStaticParams, so they are still served instantly.
 */
export const instant = false;

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const [all, profile, { html, toc }] = await Promise.all([
    getPublishedPosts(),
    getProfile(),
    renderMarkdownCached(post.content),
  ]);

  // `all` is sorted newest first.
  const idx = all.findIndex((p) => p.slug === post.slug);
  const newer = idx > 0 ? all[idx - 1] : null;
  const older = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;
  const related = relatedPosts(all, post);
  const url = absoluteUrl(`/blog/${post.slug}`);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Writing", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  return (
    <article>
      <JsonLd graph={[blogPostingJsonLd(post, profile), breadcrumbJsonLd(crumbs)]} />
      <Container className="pt-10 md:pt-14">
        <Breadcrumbs items={crumbs} />
        <header className="mt-10 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-9 md:col-start-4">
            <PostMeta post={post} />
            <h1 className="mt-6 font-display text-display-lg font-normal text-ink">{post.title}</h1>
            <p className="mt-6 max-w-[50ch] text-xl leading-snug text-ink-soft">{post.excerpt}</p>
            <p className="mt-8 flex items-center gap-3 text-sm text-muted">
              <span aria-hidden className="h-px w-8 bg-rule-strong" />
              By{" "}
              <Link href="/about" rel="author" className="link-underline text-ink">
                {profile.name}
              </Link>
            </p>
          </div>
        </header>
      </Container>

      {post.cover?.url ? (
        <div className="mx-auto mt-12 max-w-[1600px] px-3 sm:px-5 md:mt-16">
          <div className="relative aspect-[2/1] overflow-hidden border border-rule bg-surface">
            <Img src={post.cover.url} alt={post.cover.alt || ""} fill preload sizes="100vw" className="object-cover" />
          </div>
        </div>
      ) : null}

      <Container className="mt-14 md:mt-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <aside className="md:col-span-3">
            <div className="space-y-10 md:sticky md:top-24">
              {toc.length ? (
                <details className="group border-y border-rule py-4 md:hidden">
                  <summary className="eyebrow cursor-pointer list-none">Contents ↓</summary>
                  <div className="mt-4">
                    <TableOfContents items={toc} />
                  </div>
                </details>
              ) : null}
              <div className="hidden md:block">
                <TableOfContents items={toc} />
              </div>
              <div className="hidden md:block">
                <ShareLinks url={url} title={post.title} />
              </div>
            </div>
          </aside>
          <div className="min-w-0 md:col-span-7 lg:col-span-6">
            <div className="prose-notes" dangerouslySetInnerHTML={{ __html: html }} />

            {post.tags.length ? (
              <ul className="mt-14 flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full border border-rule px-3 py-1 font-mono text-xs text-muted">
                    #{t}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-10 md:hidden">
              <ShareLinks url={url} title={post.title} />
            </div>

            {/* Author */}
            <section aria-label="About the author" className="mt-14 flex gap-5 border-t border-rule pt-8">
              {profile.avatar?.url ? (
                <div className="relative size-14 shrink-0 overflow-hidden rounded-full border border-rule">
                  <Img src={profile.avatar.url} alt="" fill sizes="56px" className="object-cover" />
                </div>
              ) : null}
              <div>
                <p className="eyebrow">Written by</p>
                <p className="mt-2 font-display text-xl text-ink">{profile.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{profile.intro}</p>
                <Link href="/about" className="link-underline mt-3 inline-block text-sm text-ink hover:text-accent">
                  More about me →
                </Link>
              </div>
            </section>
          </div>
        </div>

        {/* Prev / next */}
        {newer || older ? (
          <nav aria-label="More articles" className="mt-20 grid border-y border-rule md:grid-cols-2">
            {older ? (
              <Link href={`/blog/${older.slug}`} rel="prev" className="group py-8 md:border-r md:border-rule md:pr-8">
                <span className="eyebrow">← Previous</span>
                <span className="mt-3 block font-display text-2xl text-ink group-hover:text-accent">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer ? (
              <Link
                href={`/blog/${newer.slug}`}
                rel="next"
                className="group border-t border-rule py-8 md:border-t-0 md:pl-8 md:text-right"
              >
                <span className="eyebrow">Next →</span>
                <span className="mt-3 block font-display text-2xl text-ink group-hover:text-accent">{newer.title}</span>
              </Link>
            ) : null}
          </nav>
        ) : null}

        {related.length ? (
          <section aria-labelledby="related-title" className="mt-20 grid gap-8 md:grid-cols-12">
            <h2 id="related-title" className="eyebrow pt-1 md:col-span-3">
              Related reading
            </h2>
            <div className="grid gap-8 md:col-span-9 md:grid-cols-3">
              {related.map((p) => (
                <PostRow key={p.id} post={p} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </article>
  );
}
