import type { Metadata } from "next";
import { getExperience } from "@/services/experience";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ExperienceLedger } from "@/components/sections/ExperienceLedger";
import { EmptyNote } from "@/components/ui/Placeholder";
import { ArrowLink } from "@/components/ui/ArrowLink";

export const metadata: Metadata = buildMetadata({
  title: "Experience",
  description: "Roles, responsibilities, achievements and the technologies used along the way.",
  path: "/experience",
});

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Experience", path: "/experience" },
];

export default async function ExperiencePage() {
  const items = await getExperience();
  return (
    <Container className="pt-10 md:pt-14">
      <JsonLd graph={[breadcrumbJsonLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <SectionHeader
        as="h1"
        label="Work history"
        title="Experience"
        className="mt-10 mb-14 md:mb-20"
        aside={<ArrowLink href="/about#education">Education &amp; certifications</ArrowLink>}
      />
      {items.length ? (
        <ExperienceLedger items={items} detailed headingLevel="h2" />
      ) : (
        <EmptyNote>No experience entries yet. Add them in Admin → Experience.</EmptyNote>
      )}
    </Container>
  );
}
