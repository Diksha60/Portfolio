import type { ExperienceDTO } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ExperienceLedger } from "./ExperienceLedger";

export function ExperiencePreview({ items }: { items: ExperienceDTO[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="exp-title" className="border-t border-rule py-24 md:py-32">
      <Container>
        <SectionHeader
          index="04"
          label="Experience"
          title="Where I've worked"
          id="exp-title"
          aside={<ArrowLink href="/experience">Full history</ArrowLink>}
        />
        <div className="mt-14">
          <ExperienceLedger items={items.slice(0, 3)} />
        </div>
      </Container>
    </section>
  );
}
