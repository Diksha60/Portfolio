import type { ProfileDTO } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";

export function AboutPreview({ profile }: { profile: ProfileDTO }) {
  if (!profile.aboutPreview && !profile.principles.length) return null;
  return (
    <section aria-labelledby="approach-title" className="py-24 md:py-32">
      <Container>
        <SectionHeader index="01" label="Approach" title="How I work" id="approach-title" />
        <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-6 md:col-start-4">
            {profile.aboutPreview.split(/\n{2,}/).map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-display text-2xl leading-snug text-ink md:text-[1.9rem]"
                    : "mt-5 text-base leading-relaxed text-muted"
                }
              >
                {para}
              </p>
            ))}
            <ArrowLink href="/about" className="mt-8">
              More about me
            </ArrowLink>
          </Reveal>
        </div>
        {profile.principles.length ? (
          <ol className="mt-20 grid border-t border-rule md:grid-cols-12">
            {profile.principles.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={i * 0.06}
                className="border-b border-rule py-8 md:col-span-4 md:border-b-0 md:py-10 md:pr-10 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-8"
              >
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        ) : null}
      </Container>
    </section>
  );
}
