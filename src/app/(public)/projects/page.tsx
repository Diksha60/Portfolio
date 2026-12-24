import type { Metadata } from "next";
import { Suspense } from "react";
import { getPublishedProjects } from "@/services/projects";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { ProjectGallery } from "@/components/projects/ProjectTile";
import { EmptyNote } from "@/components/ui/Placeholder";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description: "Selected projects with case studies: the problem, the approach, the stack and what shipped.",
  path: "/projects",
});

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
];

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  return (
    <Container className="pt-10 pb-8 md:pt-14">
      <JsonLd graph={[breadcrumbJsonLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <SectionHeader
        as="h1"
        label={`Index — ${projects.length} ${projects.length === 1 ? "entry" : "entries"}`}
        title="Projects"
        className="mt-10 mb-14 md:mb-20"
      />
      {projects.length ? (
        <Suspense fallback={<ProjectGallery projects={projects} />}>
          <ProjectExplorer projects={projects} />
        </Suspense>
      ) : (
        <EmptyNote>No published projects yet. Add one in Admin → Projects.</EmptyNote>
      )}
    </Container>
  );
}
