import type { Metadata } from "next";
import { getProfile } from "@/services/profile";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { AvailabilityBadge } from "@/components/ui/Availability";
import { ContactForm } from "@/components/forms/ContactForm";
import { CopyEmail } from "@/components/sections/CopyEmail";
import { LocalTime } from "@/components/sections/LocalTime";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return buildMetadata({
    title: "Contact",
    description: `Get in touch with ${profile.name} about a project, a role or a collaboration.`,
    path: "/contact",
  });
}

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default async function ContactPage() {
  const profile = await getProfile();
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd(CRUMBS)]} />
      <PageHeader
        tone="coral"
        crumbs={CRUMBS}
        title={
          <>
            Let&apos;s <em className="text-tone">talk.</em>
          </>
        }
        intro="A project, a role, or a second opinion on something you're building. This form lands straight in my inbox."
      />
      <Container className="grid gap-14 pt-12 md:grid-cols-12 md:gap-8 md:pt-16">
        <section aria-label="Contact form" className="relative md:col-span-7">
          <ContactForm />
        </section>
        <section aria-label="Other ways to reach me" className="md:col-span-4 md:col-start-9">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 text-base">
            <div className="col-span-2">
              <dt className="eyebrow mb-2">Availability</dt>
              <dd>
                <AvailabilityBadge status={profile.availability} note={profile.availabilityNote} />
              </dd>
            </div>
            {profile.email ? (
              <div className="col-span-2">
                <dt className="eyebrow mb-2">Email</dt>
                <dd>
                  <CopyEmail email={profile.email} className="text-ink" />
                </dd>
              </div>
            ) : null}
            <div>
              <dt className="eyebrow mb-2">Based in</dt>
              <dd className="text-ink-soft">{profile.location}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">My time now</dt>
              <dd className="text-ink-soft">
                <LocalTime timezone={profile.timezone} />
              </dd>
            </div>
            {profile.socials.length ? (
              <div className="col-span-2">
                <dt className="eyebrow mb-2">Find me on</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1">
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
        </section>
      </Container>
    </>
  );
}
