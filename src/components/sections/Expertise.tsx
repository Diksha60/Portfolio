import type { SkillDTO } from "@/types";
import { SKILL_GROUPS } from "@/constants/skills";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

/** Glossary-style skill listing: name, dotted leader, a short honest note. No progress bars. */
export function SkillGlossary({ skills }: { skills: SkillDTO[] }) {
  const groups = SKILL_GROUPS.map((g) => ({ ...g, items: skills.filter((s) => s.group === g.value) })).filter(
    (g) => g.items.length,
  );
  return (
    <div className="border-t border-rule">
      {groups.map((group, gi) => (
        <Reveal key={group.value} delay={gi * 0.04} className="grid gap-6 border-b border-rule py-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <h3 className="text-base font-semibold tracking-tight text-ink">{group.label}</h3>
            <p className="mt-1 text-sm text-muted">{group.blurb}</p>
          </div>
          <ul className="grid gap-x-12 gap-y-3 sm:grid-cols-2 md:col-span-9">
            {group.items.map((s) => (
              <li key={s.id} className="flex items-baseline gap-3 text-[0.95rem]">
                <span className="text-ink">{s.name}</span>
                <span aria-hidden className="dotted-leader" />
                <span className="font-mono text-xs whitespace-nowrap text-muted">{s.note}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

export function Expertise({ skills }: { skills: SkillDTO[] }) {
  if (!skills.length) return null;
  return (
    <section aria-labelledby="stack-title" className="border-t border-rule py-24 md:py-32">
      <Container>
        <SectionHeader index="03" label="Technical expertise" title="The toolkit" id="stack-title" />
        <div className="mt-14">
          <SkillGlossary skills={skills} />
        </div>
      </Container>
    </section>
  );
}
