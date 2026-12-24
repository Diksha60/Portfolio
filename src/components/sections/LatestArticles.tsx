import type { PostCard } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
import { LeadPost, PostRow } from "@/components/blog/PostList";

export function LatestArticles({ posts }: { posts: PostCard[] }) {
  if (!posts.length) return null;
  const [lead, ...rest] = posts;
  return (
    <section aria-labelledby="writing-title" className="border-t border-rule py-24 md:py-32">
      <Container>
        <SectionHeader
          index="05"
          label="Writing"
          title="Notes from the work"
          id="writing-title"
          aside={<ArrowLink href="/blog">All articles</ArrowLink>}
        />
        <div className="mt-14 grid gap-14 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <LeadPost post={lead} />
          </Reveal>
          {rest.length ? (
            <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
              {rest.map((p) => (
                <PostRow key={p.id} post={p} />
              ))}
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
