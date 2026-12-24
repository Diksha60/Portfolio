import type { Metadata } from "next";
import { getProfile } from "@/services/profile";
import { getCertifications, getEducation, getSkills } from "@/services/about";
import { getExperience } from "@/services/experience";
import { buildMetadata, breadcrumbJsonLd, profilePageJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { Prose } from "@/components/blog/Prose";
import { SkillGlossary } from "@/components/sections/Expertise";
import { ExperienceLedger } from "@/components/sections/ExperienceLedger";
import { PrincipleStrip } from "@/components/sections/AboutPreview";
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

function Chapter({
  label,
  id,
  children,
}: {
  label: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal
      as="section"
      className="border-rule grid gap-6 border-t py-12 first:border-t-0 md:grid-cols-12 md:gap-8 md:py-16"
    >
      <h2 id={id} className="font-display text-display-sm text-ink md:col-span-3">
        {label}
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

  return (
    <>
      <JsonLd graph={[profilePageJsonLd(profile), breadcrumbJsonLd(CRUMBS)]} />
      <PageHeader
        tone="sun"
        crumbs={CRUMBS}
        title={
          <>
            {profile.name}
            <span className="text-display-sm text-tone mt-2 block italic">
              {profile.designation}
            </span>
          </>
        }
        intro={
          about.introduction ? (
            <Prose source={about.introduction} className="text-xl! leading-relaxed!" />
          ) : null
        }
        aside={
          profile.avatar?.url ? (
            <div className="bg-surface relative aspect-[4/5] max-w-xs overflow-hidden rounded-[2rem]">
              <Img
                src={profile.avatar.url}
                alt={profile.avatar.alt || `Portrait of ${profile.name}`}
                fill
                preload
                sizes="(min-width: 768px) 25vw, 320px"
                className="object-cover"
              />
            </div>
          ) : null
        }
      />
      <Container className="pt-4 md:pt-8">
        {about.background ? (
          <Chapter label="Background">
            <Prose source={about.background} className="max-w-[65ch]" />
          </Chapter>
        ) : null}

        {about.philosophy || profile.principles.length ? (
          <Chapter label="How I build">
            <Prose source={about.philosophy} className="max-w-[65ch]" />
            <PrincipleStrip items={profile.principles} className="mt-10" />
          </Chapter>
        ) : null}

        {about.journey ? (
          <Chapter label="The journey">
            <Prose source={about.journey} className="max-w-[65ch]" />
          </Chapter>
        ) : null}

        {about.interests ? (
          <Chapter label="What I'm curious about">
            <Prose source={about.interests} className="max-w-[65ch]" />
          </Chapter>
        ) : null}

        {skills.length ? (
          <Chapter label="What I work with">
            <SkillGlossary skills={skills} />
          </Chapter>
        ) : null}

        {experience.length ? (
          <Chapter label="Experience" id="experience">
            <ExperienceLedger items={experience.slice(0, 4)} />
            <ArrowLink href="/experience" className="mt-8">
              Full experience
            </ArrowLink>
          </Chapter>
        ) : null}

        {education.length || certifications.length ? (
          <Chapter label="Education &amp; certificates" id="education">
            <div className="grid gap-12 lg:grid-cols-2">
              {education.length ? (
                <div>
                  <h3 className="text-ink mb-4 text-lg font-semibold">Education</h3>
                  <ul className="divide-rule divide-y">
                    {education.map((e) => (
                      <li key={e.id} className="py-5 first:pt-0">
                        <p className="text-muted text-sm">
                          {[e.startYear, e.endYear].filter(Boolean).join(" — ")}
                        </p>
                        <p className="text-ink mt-1.5 font-medium">
                          {e.qualification}
                          {e.field ? `, ${e.field}` : ""}
                        </p>
                        <p className="text-muted text-base">{e.institution}</p>
                        {e.description ? (
                          <p className="text-ink-soft mt-2 text-sm">{e.description}</p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {certifications.length ? (
                <div>
                  <h3 className="text-ink mb-4 text-lg font-semibold">
                    Achievements &amp; certifications
                  </h3>
                  <ul className="divide-rule divide-y">
                    {certifications.map((c) => (
                      <li key={c.id} className="py-5 first:pt-0">
                        <p className="text-muted text-sm">
                          <span className="text-tone">
                            {c.kind === "achievement" ? "Achievement" : "Certification"}
                          </span>
                          {c.date ? `, ${formatDate(c.date)}` : ""}
                        </p>
                        <p className="text-ink mt-1.5 font-medium">
                          {c.credentialUrl ? (
                            <a
                              href={c.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-underline hover:text-tone"
                            >
                              {c.name}
                            </a>
                          ) : (
                            c.name
                          )}
                        </p>
                        {c.issuer ? <p className="text-muted text-sm">{c.issuer}</p> : null}
                        {c.description ? (
                          <p className="text-ink-soft mt-2 text-sm">{c.description}</p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </Chapter>
        ) : null}

        {about.personal ? (
          <Chapter label="Away from the desk">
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
