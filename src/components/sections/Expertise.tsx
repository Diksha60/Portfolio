import type { SkillDTO } from "@/types";
import { SKILL_GROUPS } from "@/constants/skills";
import { TONES } from "@/constants/tones";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

/** Skills by area, each area in its own colour, with a short honest note. No progress bars. */
export function SkillGlossary({ skills }: { skills: SkillDTO[] }) {
  const groups = SKILL_GROUPS.map((g, i) => ({
    ...g,
    tone: TONES[(i + 1) % TONES.length],
    items: skills.filter((s) => s.group === g.value),
  })).filter((g) => g.items.length);
  return (
    <div className="divide-y divide-rule">
      {groups.map((group, gi) => (
        <Reveal key={group.value} delay={gi * 0.04} className="py-8 first:pt-0">
          <div data-tone={group.tone} className="grid gap-5 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <h3 className="font-display text-2xl leading-tight text-tone">{group.label}</h3>
              <p className="mt-1 text-base text-muted">{group.blurb}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-2.5 md:col-span-8">
              {group.items.map((s) => (
                <li key={s.id} className="on-tone rounded-2xl px-4 py-2.5 text-base">
                  <span className="font-medium text-ink">{s.name}</span>
                  {s.note ? <span className="ml-2 text-sm text-muted">{s.note}</span> : null}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Expertise({ skills }: { skills: SkillDTO[] }) {
  if (!skills.length) return null;
  return (
    <section aria-labelledby="stack-title" className="py-20 md:py-28">
      <Container>
        <SectionHeader title="What I work with" id="stack-title" />
        <div className="mt-12">
          <SkillGlossary skills={skills} />
        </div>
      </Container>
    </section>
  );
}
