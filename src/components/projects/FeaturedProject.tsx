import Link from "next/link";
import type { ProjectCard } from "@/types";
import { toneFor } from "@/constants/tones";
import { Img } from "@/components/ui/Img";
import { TechList } from "@/components/ui/Tag";
import { ProjectLinks } from "./ProjectLinks";

/** The lead project: large image and its story together on one coloured panel. */
export function FeaturedProject({ project }: { project: ProjectCard }) {
  return (
    <article
      data-tone={toneFor(project.category)}
      className="group on-tone grid gap-2 rounded-[2rem] p-3 md:grid-cols-12 md:p-4"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden rounded-[1.4rem] bg-surface md:col-span-8"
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
      </Link>
      <div className="flex flex-col p-4 md:col-span-4 md:p-6 lg:p-8">
        <p className="text-sm font-medium text-tone">
          {[project.category, project.year].filter(Boolean).join(", ")}
        </p>
        <h3 className="mt-3 font-display text-display-sm text-ink">
          <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-tone">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{project.summary}</p>
        <TechList items={project.technologies} className="mt-6" />
        <ProjectLinks project={project} className="mt-8 md:mt-auto md:pt-8" />
      </div>
    </article>
  );
}
