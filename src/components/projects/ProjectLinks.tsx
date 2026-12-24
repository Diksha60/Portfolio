import { ArrowLink } from "@/components/ui/ArrowLink";
import type { ProjectCard } from "@/types";
import { cn } from "@/lib/utils";

export function ProjectLinks({ project, className, details = true }: { project: ProjectCard; className?: string; details?: boolean }) {
  return (
    <div className={cn("relative z-10 flex flex-wrap gap-x-5 gap-y-2", className)}>
      {details ? (
        <ArrowLink href={`/projects/${project.slug}`} ariaLabel={`Case study: ${project.title}`}>
          Case study
        </ArrowLink>
      ) : null}
      {project.liveUrl ? (
        <ArrowLink href={project.liveUrl} ariaLabel={`Live site for ${project.title} (opens in a new tab)`}>
          Live
        </ArrowLink>
      ) : null}
      {project.repoUrl ? (
        <ArrowLink href={project.repoUrl} ariaLabel={`Source code for ${project.title} (opens in a new tab)`}>
          Source
        </ArrowLink>
      ) : null}
    </div>
  );
}
