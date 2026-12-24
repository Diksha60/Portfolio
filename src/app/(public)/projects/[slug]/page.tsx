import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getPublishedProjectSlugs, getRelatedProjects } from "@/services/projects";
import { getProfile } from "@/services/profile";
import { buildMetadata, breadcrumbJsonLd, projectJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Img } from "@/components/ui/Img";
import { TechList } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Prose } from "@/components/blog/Prose";
import { ProjectIndex } from "@/components/projects/ProjectIndex";

const PLACEHOLDER_SLUG = "__none__";

export async function generateStaticParams() {
  const slugs = await getPublishedProjectSlugs();
  return slugs.length ? slugs.map(({ slug }) => ({ slug })) : [{ slug: PLACEHOLDER_SLUG }];
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found", robots: { index: false } };
  const image = project.seo.ogImage || project.heroImage?.url || project.thumbnail?.url;
  return buildMetadata({
    title: project.seo.title || project.title,
    description: project.seo.description || project.summary,
    path: `/projects/${project.slug}`,
    image: image || null,
    imageAlt: project.heroImage?.alt || project.title,
  });
}

function Block({ label, source, index }: { label: string; source: string; index: number }) {
  if (!source.trim()) return null;
  return (
    <Reveal as="section" className="grid gap-4 border-t border-rule py-12 md:grid-cols-12 md:gap-8 md:py-16">
      <h2 className="eyebrow pt-1.5 md:col-span-3">
        <span className="text-accent">{String(index).padStart(2, "0")}</span> — {label}
      </h2>
      <Prose source={source} className="md:col-span-7" />
    </Reveal>
  );
}

/**
 * Blocks on params (rather than streaming behind Suspense) so that unknown or
 * deleted slugs return a real HTTP 404 instead of a soft 404. Known slugs are
 * prerendered by generateStaticParams, so they are still served instantly.
 */
export const instant = false;

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const [related, profile] = await Promise.all([getRelatedProjects(project), getProfile()]);
  const hero = project.heroImage?.url ? project.heroImage : project.thumbnail;

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ];

  const blocks = [
    { label: "Overview", source: project.overview },
    { label: "The problem", source: project.problem },
    { label: "The approach", source: project.solution },
    { label: "My role", source: project.role },
    { label: "Challenges", source: project.challenges },
    { label: "Results", source: project.results },
  ].filter((b) => b.source.trim());

  return (
    <article>
      <JsonLd graph={[projectJsonLd(project, profile), breadcrumbJsonLd(crumbs)]} />
      <Container className="pt-10 md:pt-14">
        <Breadcrumbs items={crumbs} />
        <header className="mt-10 grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-9">
            <p className="eyebrow">
              <span className="text-accent">Case study</span>
              {project.category ? ` — ${project.category}` : null}
            </p>
            <h1 className="mt-6 font-display text-display-lg font-normal text-ink">{project.title}</h1>
            <p className="mt-8 max-w-[44ch] text-xl leading-snug text-ink-soft md:text-2xl">{project.summary}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-end text-sm md:col-span-3 md:grid-cols-1 md:border-l md:border-rule md:pl-8">
            {project.year ? (
              <div>
                <dt className="eyebrow mb-1">Year</dt>
                <dd>{project.year}</dd>
              </div>
            ) : null}
            {project.category ? (
              <div>
                <dt className="eyebrow mb-1">Type</dt>
                <dd>{project.category}</dd>
              </div>
            ) : null}
            {project.liveUrl || project.repoUrl ? (
              <div className="col-span-2 md:col-span-1">
                <dt className="eyebrow mb-1">Links</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-1">
                  {project.liveUrl ? <ArrowLink href={project.liveUrl}>Live website</ArrowLink> : null}
                  {project.repoUrl ? <ArrowLink href={project.repoUrl}>Source code</ArrowLink> : null}
                </dd>
              </div>
            ) : null}
          </dl>
        </header>
      </Container>

      {hero?.url ? (
        <div className="mx-auto mt-14 max-w-[1600px] px-3 sm:px-5 md:mt-20">
          <div className="relative aspect-[16/9] overflow-hidden border border-rule bg-surface">
            <Img src={hero.url} alt={hero.alt || project.title} fill preload sizes="100vw" className="object-cover" />
          </div>
        </div>
      ) : null}

      <Container className="mt-16 md:mt-24">
        {project.technologies.length ? (
          <section className="grid gap-4 border-t border-rule py-10 md:grid-cols-12 md:gap-8">
            <h2 className="eyebrow pt-1 md:col-span-3">Stack</h2>
            <TechList items={project.technologies} className="text-sm md:col-span-9" />
          </section>
        ) : null}

        {blocks.slice(0, 3).map((b, i) => (
          <Block key={b.label} label={b.label} source={b.source} index={i + 1} />
        ))}

        {project.features.length ? (
          <Reveal as="section" className="grid gap-4 border-t border-rule py-12 md:grid-cols-12 md:gap-8 md:py-16">
            <h2 className="eyebrow pt-1.5 md:col-span-3">Key features</h2>
            <ol className="grid gap-x-10 gap-y-6 sm:grid-cols-2 md:col-span-9">
              {project.features.map((f, i) => (
                <li key={`${f}-${i}`} className="flex gap-4 border-t border-rule pt-4">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-ink-soft">{f}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        ) : null}

        {blocks.slice(3).map((b, i) => (
          <Block key={b.label} label={b.label} source={b.source} index={i + 4} />
        ))}
      </Container>

      {project.gallery.length ? (
        <section aria-labelledby="gallery-title" className="mt-10">
          <Container>
            <h2 id="gallery-title" className="eyebrow border-t border-rule pt-12">
              Gallery
            </h2>
          </Container>
          <div className="mx-auto mt-10 grid max-w-[1600px] gap-6 px-3 sm:px-5 md:grid-cols-2">
            {project.gallery.map((g, i) => (
              <figure
                key={`${g.url}-${i}`}
                className={i % 3 === 0 || (i % 3 === 1 && i === project.gallery.length - 1) ? "md:col-span-2" : undefined}
              >
                <div className="relative aspect-[16/10] overflow-hidden border border-rule bg-surface">
                  <Img
                    src={g.url}
                    alt={g.alt || `${project.title} screenshot ${i + 1}`}
                    fill
                    sizes={i % 3 === 0 ? "100vw" : "50vw"}
                    className="object-cover"
                  />
                </div>
                {g.caption ? (
                  <figcaption className="mt-3 font-mono text-xs text-muted">
                    <span className="text-accent">Fig. {i + 1}</span> — {g.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <Container className="mt-24 md:mt-32">
        {related.length ? (
          <section aria-labelledby="related-title">
            <div className="mb-10 flex items-end justify-between gap-6">
              <h2 id="related-title" className="font-display text-display-sm text-ink">
                Related work
              </h2>
              <ArrowLink href="/projects">All projects</ArrowLink>
            </div>
            <ProjectIndex projects={related} />
          </section>
        ) : (
          <Link href="/projects" className="font-mono text-sm text-muted hover:text-ink">
            ← Back to all projects
          </Link>
        )}
      </Container>
    </article>
  );
}
