import type { ExperienceDTO } from "@/types";
import { formatPeriod } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { TechList } from "@/components/ui/Tag";

/** Dates in the margin, role + company, then the substance. */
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
    <ol className="divide-y divide-rule">
      {items.map((e, i) => (
        <Reveal
          as="li"
          key={e.id}
          delay={Math.min(i, 4) * 0.05}
          className="grid gap-4 py-10 first:pt-0 md:grid-cols-12 md:gap-8 md:py-12"
        >
          <div className="text-sm leading-relaxed text-muted md:col-span-3">
            <p
              data-tone={e.current ? "leaf" : undefined}
              className={e.current ? "inline-block rounded-full bg-tone-tint px-3 py-1 font-medium text-tone" : "py-1"}
            >{formatPeriod(e.startDate, e.endDate, e.current)}</p>
            <p className="mt-1">
              {[e.employmentType, e.location].filter(Boolean).join(", ")}
            </p>
          </div>
          <div className="md:col-span-4">
            <H className="font-display text-2xl leading-tight text-ink md:text-[1.75rem]">{e.role}</H>
            <p className="mt-1 text-ink-soft">
              {e.companyUrl ? (
                <a href={e.companyUrl} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-tone">
                  {e.company}
                </a>
              ) : (
                e.company
              )}
            </p>
          </div>
          <div className="md:col-span-5">
            {e.summary ? <p className="text-base leading-relaxed text-ink-soft">{e.summary}</p> : null}
            {(detailed ? e.responsibilities : e.responsibilities.slice(0, 2)).length ? (
              <>
                {detailed ? <Sub className="eyebrow mt-6 mb-3">What I did</Sub> : null}
                <ul className="mt-4 space-y-2 text-base leading-relaxed text-muted">
                  {(detailed ? e.responsibilities : e.responsibilities.slice(0, 2)).map((r) => (
                    <li key={r} className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:size-1.5 before:rounded-full before:bg-leaf before:content-['']">
                      {r}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {detailed && e.achievements.length ? (
              <>
                <Sub className="eyebrow mt-6 mb-3">What I&apos;m proud of</Sub>
                <ul className="space-y-2 text-base leading-relaxed text-muted">
                  {e.achievements.map((a) => (
                    <li key={a} className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:size-1.5 before:rounded-full before:bg-leaf before:content-['']">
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
