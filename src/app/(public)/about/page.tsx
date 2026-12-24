import type { Metadata } from "next";
import { getProfile } from "@/services/profile";
import { getCertifications, getEducation, getSkills } from "@/services/about";
import { getExperience } from "@/services/experience";
import { buildMetadata, breadcrumbJsonLd, profilePageJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Prose } from "@/components/blog/Prose";
import { SkillGlossary } from "@/components/sections/Expertise";
import { ExperienceLedger } from "@/components/sections/ExperienceLedger";
import { ContactCTA } from "@/components/sections/ContactCTA";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return buildMetadata({
    title: "About",
    description: profile.intro || `About ${profile.name}: background, approach and experience.`,
    path: "/about",
    image: profile.avatar?.url || null,
    type: "profile",
  });
}

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

function Chapter({ n, label, id, children }: { n: string; label: string; id?: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="grid gap-5 border-t border-rule py-14 md:grid-cols-12 md:gap-8 md:py-20">
      <h2 id={id} className="eyebrow pt-1.5 md:col-span-3">
        <span className="text-accent">§{n}</span> — {label}
      </h2>
      <div className="md:col-span-9">{children}</div>
    </Reveal>
  );
}

export default async function AboutPage() {
  const [profile, skills, education, certifications, experience] = await Promise.all([
    getProfile(),
    getSkills(),
    getEducation(),
    getCertifications(),
    getExperience(),
  ]);
  const { about } = profile;
  let n = 0;
  const next = () => String(++n).padStart(2, "0");

  return (
    <>
      <JsonLd graph={[profilePageJsonLd(profile), breadcrumbJsonLd(CRUMBS)]} />
      <Container className="pt-10 md:pt-14">
        <Breadcrumbs items={CRUMBS} />

        <header className="mt-10 grid gap-10 pb-16 md:grid-cols-12 md:gap-8 md:pb-24">
          <div className="md:col-span-8">
            <p className="eyebrow">About</p>
            <h1 className="mt-6 font-display text-display-lg font-normal text-ink">
              {profile.name}
              <span className="block text-muted italic">{profile.designation}</span>
            </h1>
            {about.introduction ? (
              <Prose source={about.introduction} className="mt-10 max-w-[60ch] !text-xl !leading-relaxed text-ink" />
            ) : null}
          </div>
          {profile.avatar?.url ? (
            <div className="md:col-span-3 md:col-start-10">
              <div className="relative aspect-[4/5] overflow-hidden border border-rule bg-surface">
                <Img
                  src={profile.avatar.url}
                  alt={profile.avatar.alt || `Portrait of ${profile.name}`}
                  fill
                  preload
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-xs text-muted">{profile.location}</p>
            </div>
          ) : null}
        </header>

        {about.background ? (
          <Chapter n={next()} label="Background">
            <Prose source={about.background} className="max-w-[65ch]" />
          </Chapter>
        ) : null}

        {about.philosophy || profile.principles.length ? (
          <Chapter n={next()} label="How I build">
            <Prose source={about.philosophy} className="max-w-[65ch]" />
            {profile.principles.length ? (
              <ol className="mt-10 grid gap-8 sm:grid-cols-2">
                {profile.principles.map((p, i) => (
                  <li key={p.title} className="border-t border-rule pt-5">
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    <h3 className="mt-3 font-semibold text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.body}</p>
                  </li>
                ))}
              </ol>
            ) : null}
          </Chapter>
        ) : null}

        {about.journey ? (
          <Chapter n={next()} label="The journey">
            <Prose source={about.journey} className="max-w-[65ch]" />
          </Chapter>
        ) : null}

        {about.interests ? (
          <Chapter n={next()} label="Technical interests">
            <Prose source={about.interests} className="max-w-[65ch]" />
          </Chapter>
        ) : null}

        {skills.length ? (
          <Chapter n={next()} label="Toolkit">
            <SkillGlossary skills={skills} />
          </Chapter>
        ) : null}

        {experience.length ? (
          <Chapter n={next()} label="Experience" id="experience">
            <ExperienceLedger items={experience.slice(0, 4)} />
            <ArrowLink href="/experience" className="mt-8">
              Full experience
            </ArrowLink>
          </Chapter>
        ) : null}

        {education.length || certifications.length ? (
          <Chapter n={next()} label="Education & credentials" id="education">
            <div className="grid gap-12 lg:grid-cols-2">
              {education.length ? (
                <div>
                  <h3 className="mb-4 text-sm font-semibold text-ink">Education</h3>
                  <ul className="border-t border-rule">
                    {education.map((e) => (
                      <li key={e.id} className="border-b border-rule py-5">
                        <p className="font-mono text-xs text-muted">
                          {[e.startYear, e.endYear].filter(Boolean).join(" — ")}
                        </p>
                        <p className="mt-1.5 font-medium text-ink">
                          {e.qualification}
                          {e.field ? `, ${e.field}` : ""}
                        </p>
                        <p className="text-sm text-muted">{e.institution}</p>
                        {e.description ? <p className="mt-2 text-sm text-ink-soft">{e.description}</p> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {certifications.length ? (
                <div>
                  <h3 className="mb-4 text-sm font-semibold text-ink">Achievements &amp; certifications</h3>
                  <ul className="border-t border-rule">
                    {certifications.map((c) => (
                      <li key={c.id} className="border-b border-rule py-5">
                        <p className="font-mono text-xs text-muted">
                          <span className="text-accent">{c.kind === "achievement" ? "Achievement" : "Certification"}</span>
                          {c.date ? ` · ${formatDate(c.date)}` : ""}
                        </p>
                        <p className="mt-1.5 font-medium text-ink">
                          {c.credentialUrl ? (
                            <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-accent">
                              {c.name}
                            </a>
                          ) : (
                            c.name
                          )}
                        </p>
                        {c.issuer ? <p className="text-sm text-muted">{c.issuer}</p> : null}
                        {c.description ? <p className="mt-2 text-sm text-ink-soft">{c.description}</p> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </Chapter>
        ) : null}

        {about.personal ? (
          <Chapter n={next()} label="Away from the desk">
            <Prose source={about.personal} className="max-w-[65ch]" />
          </Chapter>
        ) : null}
      </Container>
      <div className="mt-16">
        <ContactCTA profile={profile} />
      </div>
    </>
  );
}
