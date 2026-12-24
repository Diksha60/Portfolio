import type { ProfileDTO } from "@/types";
import type { Tone } from "@/constants/tones";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const PRINCIPLE_TONES: Tone[] = ["leaf", "sky", "plum", "coral"];

/** One continuous strip of colour blocks, a principle in each. */
export function PrincipleStrip({ items, className }: { items: ProfileDTO["principles"]; className?: string }) {
  if (!items.length) return null;
  return (
    <ul className={cn("flex flex-col overflow-hidden rounded-3xl md:flex-row md:flex-wrap", className)}>
      {items.map((p, i) => (
        <li
          key={p.title}
          data-tone={PRINCIPLE_TONES[i % PRINCIPLE_TONES.length]}
          className="on-tone flex-1 px-7 py-8 md:min-w-[16rem] md:px-8 md:py-12"
        >
          <h3 className="font-display text-2xl leading-tight text-tone">{p.title}</h3>
          <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-ink-soft">{p.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function AboutPreview({ profile }: { profile: ProfileDTO }) {
  if (!profile.aboutPreview && !profile.principles.length) return null;
  return (
    <section aria-labelledby="approach-title" className="py-20 md:py-28">
      <Container>
        <div className="grid gap-8 md:grid-cols-12">
          <SectionHeader title="How I work" id="approach-title" className="md:col-span-4 md:items-start" />
          <Reveal className="md:col-span-8">
            {profile.aboutPreview.split(/\n{2,}/).map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-display text-2xl leading-snug text-ink md:text-[1.9rem]"
                    : "mt-5 max-w-[65ch] text-lg leading-relaxed text-muted"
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
        <PrincipleStrip items={profile.principles} className="mt-14 md:mt-20" />
      </Container>
    </section>
  );
}
