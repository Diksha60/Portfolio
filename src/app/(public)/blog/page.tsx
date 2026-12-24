import type { Metadata } from "next";
import { Suspense } from "react";
import { getPublishedPosts } from "@/services/posts";
import { getCategories } from "@/services/categories";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { LeadPost } from "@/components/blog/PostList";
import { BlogExplorer, PostIndexRow } from "@/components/blog/BlogExplorer";
import { EmptyNote } from "@/components/ui/Placeholder";

export const metadata: Metadata = buildMetadata({
  title: "Writing",
  description: "Articles on building, shipping and maintaining web software.",
  path: "/blog",
});

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Writing", path: "/blog" },
];

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPublishedPosts(), getCategories()]);
  const featured = posts.filter((p) => p.featured).slice(0, 2);

  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd(CRUMBS)]} />
      <PageHeader
        tone="plum"
        crumbs={CRUMBS}
        title="Writing"
        intro="Notes on building, shipping and looking after web software."
      />
      <Container className="pt-12 md:pt-16">
        {featured.length ? (
          <section
            aria-label="Featured articles"
            className="mb-20 grid gap-14 md:grid-cols-12 md:gap-8"
          >
            <div className={featured.length > 1 ? "md:col-span-7" : "md:col-span-9"}>
              <LeadPost post={featured[0]} headingLevel="h2" priority />
            </div>
            {featured[1] ? (
              <div className="md:col-span-4 md:col-start-9 md:pt-24">
                <LeadPost post={featured[1]} headingLevel="h2" />
              </div>
            ) : null}
          </section>
        ) : null}

        {posts.length ? (
          <Suspense
            fallback={posts.map((p) => (
              <PostIndexRow key={p.id} post={p} />
            ))}
          >
            <BlogExplorer posts={posts} categories={categories} />
          </Suspense>
        ) : (
          <EmptyNote>No published articles yet. Write one in Admin → Blog.</EmptyNote>
        )}
      </Container>
    </>
  );
}
