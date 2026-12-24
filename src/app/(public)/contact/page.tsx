import type { Metadata } from "next";
import { getProfile } from "@/services/profile";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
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
    <Container className="pt-10 md:pt-14">
      <JsonLd graph={[breadcrumbJsonLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <div className="mt-10 grid gap-16 md:grid-cols-12 md:gap-8">
        <header className="md:col-span-5">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-6 font-display text-display-lg font-normal text-ink">
            Let&apos;s <em className="text-accent">talk.</em>
          </h1>
          <p className="mt-8 max-w-[40ch] text-lg leading-relaxed text-ink-soft">
            A project, a role, or a second opinion on something you&apos;re building — the form below lands straight in
            my inbox.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-rule pt-8 text-sm">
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
              <dt className="eyebrow mb-2">Location</dt>
              <dd className="text-ink-soft">{profile.location}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Local time</dt>
              <dd className="text-ink-soft">
                <LocalTime timezone={profile.timezone} />
              </dd>
            </div>
            {profile.socials.length ? (
              <div className="col-span-2">
                <dt className="eyebrow mb-2">Elsewhere</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1">
                    {profile.socials.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} target="_blank" rel="noopener noreferrer me" className="link-underline text-ink hover:text-accent">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}
          </dl>
        </header>
        <section aria-label="Contact form" className="relative md:col-span-6 md:col-start-7 md:pt-24">
          <ContactForm />
        </section>
      </div>
    </Container>
  );
}
