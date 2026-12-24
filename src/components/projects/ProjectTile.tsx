import Link from "next/link";
import type { ProjectCard } from "@/types";
import { Img } from "@/components/ui/Img";
import { TechList } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";
import { ProjectLinks } from "./ProjectLinks";

/** Gallery tile. `variant` changes proportion so the grid never reads as identical cards. */
export function ProjectTile({
  project,
  index,
  variant = "wide",
  headingLevel = "h2",
  priority = false,
}: {
  project: ProjectCard;
  index: number;
  variant?: "wide" | "tall" | "square";
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}) {
  const H = headingLevel;
  return (
    <article className="group relative flex flex-col">
      <div
        className={cn(
          "relative overflow-hidden border border-rule bg-surface",
          variant === "wide" && "aspect-[16/10]",
          variant === "tall" && "aspect-[4/5]",
          variant === "square" && "aspect-square",
        )}
      >
        {project.thumbnail?.url ? (
          <Img
            src={project.thumbnail.url}
            alt={project.thumbnail.alt || project.title}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            preload={priority}
            className="object-cover transition-transform duration-[1.2s] ease-out-quart group-hover:scale-[1.035]"
          />
        ) : null}
        {project.featured ? (
          <span className="absolute top-3 left-3 bg-paper/90 px-2 py-1 font-mono text-[0.65rem] tracking-wider uppercase">
            Featured
          </span>
        ) : null}
      </div>
      <div className="mt-5 flex items-baseline gap-4">
        <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs text-muted">
            {[project.category, project.year].filter(Boolean).join(" · ")}
          </p>
          <H className="mt-1.5 font-display text-2xl leading-tight text-ink md:text-3xl">
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:content-[''] group-hover:italic"
            >
              {project.title}
            </Link>
          </H>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">{project.summary}</p>
          <TechList items={project.technologies} max={6} className="mt-4" />
          <ProjectLinks project={project} details={false} className="mt-4" />
        </div>
      </div>
    </article>
  );
}

/** Asymmetric 12-col rhythm: 7/5, 5/7, then a full-width break every fifth item. */
const PATTERN: { span: string; variant: "wide" | "tall" | "square" }[] = [
  { span: "lg:col-span-7", variant: "wide" },
  { span: "lg:col-span-5 lg:mt-24", variant: "tall" },
  { span: "lg:col-span-5", variant: "square" },
  { span: "lg:col-span-7 lg:mt-16", variant: "wide" },
  { span: "lg:col-span-8 lg:col-start-3", variant: "wide" },
];

export function ProjectGallery({ projects }: { projects: ProjectCard[] }) {
  return (
    <div className="grid gap-x-8 gap-y-20 md:grid-cols-2 lg:grid-cols-12">
      {projects.map((p, i) => {
        const slot = PATTERN[i % PATTERN.length];
        return (
          <div key={p.id} className={cn(slot.span, i % 5 === 4 && "md:col-span-2")}>
            <ProjectTile project={p} index={i} variant={slot.variant} priority={i === 0} />
          </div>
        );
      })}
    </div>
  );
}
