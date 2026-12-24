import Link from "next/link";
import type { ProjectCard } from "@/types";
import { Img } from "@/components/ui/Img";
import { TechList } from "@/components/ui/Tag";
import { ProjectLinks } from "./ProjectLinks";

/** The lead project: large plate image with the case details set beside it. */
export function FeaturedProject({ project, index = 1 }: { project: ProjectCard; index?: number }) {
  return (
    <article className="group grid gap-8 md:grid-cols-12 md:gap-8">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border border-rule bg-surface md:col-span-8"
        aria-label={`${project.title} — read the case study`}
      >
        {project.thumbnail?.url ? (
          <Img
            src={project.thumbnail.url}
            alt={project.thumbnail.alt || project.title}
            fill
            sizes="(min-width: 768px) 66vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-out-quart group-hover:scale-[1.035]"
          />
        ) : null}
        <span className="absolute top-4 left-4 bg-paper/90 px-2 py-1 font-mono text-[0.7rem] tracking-wider text-ink uppercase">
          Featured
        </span>
      </Link>
      <div className="flex flex-col md:col-span-4 md:pt-2">
        <p className="font-mono text-xs text-muted">
          <span className="text-accent">{String(index).padStart(2, "0")}</span>
          {project.category ? ` · ${project.category}` : null}
          {project.year ? ` · ${project.year}` : null}
        </p>
        <h3 className="mt-4 font-display text-display-sm text-ink">
          <Link href={`/projects/${project.slug}`} className="hover:italic">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted">{project.summary}</p>
        <TechList items={project.technologies} className="mt-6" />
        <ProjectLinks project={project} className="mt-8 md:mt-auto md:pt-8" />
      </div>
    </article>
  );
}
