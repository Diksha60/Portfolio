import type { ExperienceDTO } from "@/types";
import { formatPeriod } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { TechList } from "@/components/ui/Tag";

/** Ledger layout: dates in the margin, role + company, then the substance. */
export function ExperienceLedger({
  items,
  detailed = false,
  headingLevel = "h3",
}: {
  items: ExperienceDTO[];
  detailed?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const Sub = headingLevel === "h2" ? "h3" : "h4";
  return (
    <ol className="border-t border-rule">
      {items.map((e, i) => (
        <Reveal
          as="li"
          key={e.id}
          delay={Math.min(i, 4) * 0.05}
          className="grid gap-4 border-b border-rule py-10 md:grid-cols-12 md:gap-8 md:py-12"
        >
          <div className="font-mono text-xs leading-relaxed text-muted md:col-span-3">
            <p className={e.current ? "text-accent" : undefined}>{formatPeriod(e.startDate, e.endDate, e.current)}</p>
            <p className="mt-1">
              {[e.employmentType, e.location].filter(Boolean).join(" · ")}
            </p>
          </div>
          <div className="md:col-span-4">
            <H className="font-display text-2xl leading-tight text-ink md:text-[1.75rem]">{e.role}</H>
            <p className="mt-1 text-ink-soft">
              {e.companyUrl ? (
                <a href={e.companyUrl} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-accent">
                  {e.company}
                </a>
              ) : (
                e.company
              )}
            </p>
          </div>
          <div className="md:col-span-5">
            {e.summary ? <p className="text-[0.95rem] leading-relaxed text-ink-soft">{e.summary}</p> : null}
            {(detailed ? e.responsibilities : e.responsibilities.slice(0, 2)).length ? (
              <>
                {detailed ? <Sub className="eyebrow mt-6 mb-3">Responsibilities</Sub> : null}
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {(detailed ? e.responsibilities : e.responsibilities.slice(0, 2)).map((r) => (
                    <li key={r} className="relative pl-5 before:absolute before:left-0 before:text-accent before:content-['–']">
                      {r}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {detailed && e.achievements.length ? (
              <>
                <Sub className="eyebrow mt-6 mb-3">Achievements</Sub>
                <ul className="space-y-2 text-sm leading-relaxed text-muted">
                  {e.achievements.map((a) => (
                    <li key={a} className="relative pl-5 before:absolute before:left-0 before:text-accent before:content-['↳']">
                      {a}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {detailed ? <TechList items={e.technologies} className="mt-6" /> : null}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
