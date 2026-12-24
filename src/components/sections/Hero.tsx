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

/** Stand-in for a portrait: initials on a sun over the hills, or a moon in the dark theme. */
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
      className="scene-sky bg-scene-sky @container relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] lg:aspect-square"
    >
      <svg viewBox="0 0 400 400" className="fill-scene-orb absolute inset-x-0 top-0 hidden w-full dark:block">
        <circle cx="42" cy="58" r="2.5" />
        <circle cx="86" cy="128" r="1.5" />
        <circle cx="30" cy="196" r="2" />
        <circle cx="118" cy="32" r="1.5" />
        <circle cx="318" cy="38" r="2" />
        <circle cx="366" cy="92" r="2.5" />
        <circle cx="344" cy="168" r="1.5" />
        <circle cx="376" cy="220" r="1.5" />
      </svg>
      <span className="scene-orb bg-scene-orb font-display text-scene-orb-ink absolute top-[12%] left-1/2 grid size-[62cqw] -translate-x-1/2 place-items-center rounded-full text-[27cqw] leading-none italic">
        {letters}
      </span>
      <svg
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[42%] w-full"
      >
        <path className="fill-scene-far" d="M0 90 70 30l45 38 75-62 80 72 50-36 80 58v110H0Z" />
        <path className="fill-scene-near" d="M0 130c60-40 120-30 180 0s140 30 220-14v84H0Z" />
      </svg>
    </div>
  );
}

export function Hero({ profile }: { profile: ProfileDTO }) {
  const nameLines = splitName(profile.name);
  return (
    <section
      data-tone="hero"
      aria-labelledby="hero-title"
      className="on-tone rounded-b-[2rem] md:rounded-b-[3rem]"
    >
      <Container>
        <div className="grid gap-10 pt-12 pb-14 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-20">
          <div className="lg:col-span-8">
            <h1 id="hero-title" className="font-display text-display-xl text-ink font-normal">
              <span className="text-display-sm mb-4 block italic md:mb-6">Namaste, I&apos;m</span>
              <TextReveal lines={nameLines} />
              <span className="sr-only">, {profile.designation}</span>
            </h1>

            <div className="mt-10 grid gap-8 md:grid-cols-8 lg:mt-14">
              <div className="animate-fade-in [animation-delay:250ms] md:col-span-6">
                <p className="text-ink text-xl leading-snug tracking-tight sm:text-2xl md:text-[1.75rem] md:leading-[1.25]">
                  {profile.headline}
                </p>
                {profile.intro ? (
                  <p className="text-muted mt-5 max-w-[52ch] text-lg leading-relaxed">
                    {profile.intro}
                  </p>
                ) : null}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <ButtonLink href="/projects" size="lg" className="group">
                    See my work
                    <ArrowDown
                      aria-hidden
                      className="size-4 -rotate-90 transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </ButtonLink>
                  <ArrowLink href="/contact" className="text-base">
                    Let&apos;s talk
                  </ArrowLink>
                </div>
              </div>
            </div>
          </div>

          {/* Spec sheet */}
          <aside
            aria-label="At a glance"
            className="animate-fade-in [animation-delay:400ms] lg:col-span-4"
          >
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-6 sm:grid-cols-[180px_1fr] lg:block">
              <div className="max-w-[220px] lg:max-w-none">
                {profile.avatar?.url ? (
                  <div className="group bg-surface relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:aspect-square">
                    <Img
                      src={profile.avatar.url}
                      alt={profile.avatar.alt || `Portrait of ${profile.name}`}
                      fill
                      preload
                      sizes="(min-width: 1024px) 30vw, 220px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <Monogram name={profile.name} />
                )}
              </div>
              <dl className="space-y-4 text-base lg:mt-8 lg:grid lg:grid-cols-2 lg:gap-x-6 lg:gap-y-5 lg:space-y-0">
                <div>
                  <dt className="eyebrow mb-0.5">Right now</dt>
                  <dd>
                    <AvailabilityBadge
                      status={profile.availability}
                      note={profile.availabilityNote}
                    />
                  </dd>
                </div>
                {profile.currentFocus ? (
                  <div>
                    <dt className="eyebrow mb-0.5">Working on</dt>
                    <dd className="text-ink-soft">{profile.currentFocus}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="eyebrow mb-0.5">Based in</dt>
                  <dd className="text-ink-soft">
                    {profile.location}
                    <span className="block text-sm">
                      <LocalTime
                        timezone={profile.timezone}
                        before="It's "
                        after=" here right now"
                      />
                    </span>
                  </dd>
                </div>
                {profile.socials.length ? (
                  <div>
                    <dt className="eyebrow mb-0.5">Find me on</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-x-4 gap-y-1">
                        {profile.socials.map((s) => (
                          <li key={s.url}>
                            <a
                              href={s.url}
                              target="_blank"
                              rel="noopener noreferrer me"
                              className="link-underline text-ink hover:text-tone"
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
