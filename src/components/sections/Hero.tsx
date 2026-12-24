import { ArrowDown } from "lucide-react";
import type { ProfileDTO } from "@/types";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { TextReveal } from "@/components/ui/TextReveal";
import { AvailabilityBadge } from "@/components/ui/Availability";
import { Img } from "@/components/ui/Img";
import { LocalTime } from "./LocalTime";

function splitName(name: string): string[] {
  const parts = name.trim().split(/\s+/);
  if (parts.length <= 1) return [name];
  return [parts.slice(0, -1).join(" "), parts[parts.length - 1]];
}

function Monogram({ name }: { name: string }) {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
  return (
    <div
      aria-hidden
      className="@container relative grid aspect-[4/5] w-full place-items-center overflow-hidden border border-rule bg-surface"
    >
      {/* registration marks */}
      {["top-2 left-2", "top-2 right-2", "bottom-2 left-2", "bottom-2 right-2"].map((pos) => (
        <span key={pos} className={`absolute ${pos} size-3 border-rule-strong`}>
          <span className="absolute top-1/2 left-0 h-px w-full bg-rule-strong" />
          <span className="absolute top-0 left-1/2 h-full w-px bg-rule-strong" />
        </span>
      ))}
      <span className="font-display text-[40cqw] leading-none text-ink italic">
        {letters}
        <span className="text-accent">.</span>
      </span>
    </div>
  );
}

export function Hero({ profile }: { profile: ProfileDTO }) {
  const nameLines = splitName(profile.name);
  return (
    <section aria-labelledby="hero-title" className="relative border-b border-rule">
      <Container>
        {/* Running header */}
        <div className="flex items-center justify-between gap-4 border-b border-rule py-4 font-mono text-[0.7rem] tracking-[0.08em] text-muted uppercase">
          <span>{profile.designation}</span>
          <span className="hidden sm:inline">{profile.location}</span>
          <span className="hidden md:inline">
            <LocalTime timezone={profile.timezone} />
          </span>
        </div>

        <div className="grid gap-10 pt-12 pb-14 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-20">
          <div className="lg:col-span-9">
            <h1 id="hero-title" className="font-display text-display-xl font-normal text-ink">
              <TextReveal lines={nameLines} />
              <span className="sr-only">, {profile.designation}</span>
            </h1>

            <div className="mt-10 grid gap-8 md:grid-cols-9 lg:mt-14">
              <div className="animate-fade-in [animation-delay:250ms] md:col-span-6">
                <p className="text-xl leading-snug tracking-tight text-ink sm:text-2xl md:text-[1.75rem] md:leading-[1.25]">
                  {profile.headline}
                </p>
                {profile.intro ? <p className="mt-5 max-w-[52ch] text-base text-muted">{profile.intro}</p> : null}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <ButtonLink href="/projects" size="lg" className="group">
                    View my work
                    <ArrowDown
                      aria-hidden
                      className="size-4 -rotate-90 transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </ButtonLink>
                  <ArrowLink href="/contact" className="text-[0.95rem]">
                    Let&apos;s talk
                  </ArrowLink>
                </div>
              </div>
            </div>
          </div>

          {/* Spec sheet */}
          <aside
            aria-label="At a glance"
            className="animate-fade-in [animation-delay:400ms] lg:col-span-3 lg:border-l lg:border-rule lg:pl-8"
          >
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-6 sm:grid-cols-[180px_1fr] lg:block">
              <div className="max-w-[220px] lg:max-w-none">
                {profile.avatar?.url ? (
                  <div className="group relative aspect-[4/5] overflow-hidden border border-rule bg-surface">
                    <Img
                      src={profile.avatar.url}
                      alt={profile.avatar.alt || `Portrait of ${profile.name}`}
                      fill
                      preload
                      sizes="(min-width: 1024px) 22vw, 220px"
                      className="object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
                    />
                  </div>
                ) : (
                  <Monogram name={profile.name} />
                )}
              </div>
              <dl className="space-y-4 text-sm lg:mt-8">
                <div>
                  <dt className="eyebrow mb-1.5">Status</dt>
                  <dd>
                    <AvailabilityBadge status={profile.availability} note={profile.availabilityNote} />
                  </dd>
                </div>
                {profile.currentFocus ? (
                  <div>
                    <dt className="eyebrow mb-1.5">Currently</dt>
                    <dd className="text-ink-soft">{profile.currentFocus}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="eyebrow mb-1.5">Based in</dt>
                  <dd className="text-ink-soft">{profile.location}</dd>
                </div>
                {profile.socials.length ? (
                  <div>
                    <dt className="eyebrow mb-1.5">Elsewhere</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-x-4 gap-y-1">
                        {profile.socials.map((s) => (
                          <li key={s.url}>
                            <a
                              href={s.url}
                              target="_blank"
                              rel="noopener noreferrer me"
                              className="link-underline text-ink hover:text-accent"
                            >
                              {s.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
