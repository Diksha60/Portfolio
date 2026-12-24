import type { Metadata } from "next";
import { Suspense } from "react";
import { getPublishedProjects } from "@/services/projects";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { ProjectGallery } from "@/components/projects/ProjectTile";
import { EmptyNote } from "@/components/ui/Placeholder";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Selected projects with case studies: the problem, the approach, the stack and what shipped.",
  path: "/projects",
});

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
];

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd(CRUMBS)]} />
      <PageHeader
        tone="sky"
        crumbs={CRUMBS}
        title="Projects"
        intro="Things I've built, with the story behind each one."
      />
      <Container className="pt-12 md:pt-16">
        {projects.length ? (
          <Suspense fallback={<ProjectGallery projects={projects} />}>
            <ProjectExplorer projects={projects} />
          </Suspense>
        ) : (
          <EmptyNote>No published projects yet. Add one in Admin → Projects.</EmptyNote>
        )}
      </Container>
    </>
  );
}
