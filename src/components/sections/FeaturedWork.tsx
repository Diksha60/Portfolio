import type { ProjectCard } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
import { EmptyNote } from "@/components/ui/Placeholder";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectIndex } from "@/components/projects/ProjectIndex";

export function FeaturedWork({ projects }: { projects: ProjectCard[] }) {
  const [lead, ...rest] = projects;
  return (
    <section aria-labelledby="work-title" className="pb-10 md:pb-14">
      <Container>
        <SectionHeader
          title="Things I've built"
          id="work-title"
          aside={<ArrowLink href="/projects">All projects</ArrowLink>}
        />
        <div className="mt-10 md:mt-12">
          {lead ? (
            <>
              <Reveal>
                <FeaturedProject project={lead} />
              </Reveal>
              {rest.length ? (
                <div className="mt-3">
                  <ProjectIndex projects={rest} />
                </div>
              ) : null}
            </>
          ) : (
            <EmptyNote>No featured projects yet. Mark a project as featured in Admin → Projects.</EmptyNote>
          )}
        </div>
      </Container>
    </section>
  );
}
