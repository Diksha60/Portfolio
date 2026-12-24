import type { Metadata } from "next";
import { getExperience } from "@/services/experience";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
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
    <>
      <JsonLd graph={[breadcrumbJsonLd(CRUMBS)]} />
      <PageHeader
        tone="leaf"
        crumbs={CRUMBS}
        title="Experience"
        intro="Where I've worked, what I did there, and the tools I used along the way."
        aside={<ArrowLink href="/about#education">Education &amp; certifications</ArrowLink>}
      />
      <Container className="pt-14 md:pt-20">
        {items.length ? (
          <ExperienceLedger items={items} detailed headingLevel="h2" />
        ) : (
          <EmptyNote>No experience entries yet. Add them in Admin → Experience.</EmptyNote>
        )}
      </Container>
    </>
  );
}
