import Link from "next/link";
import { cacheLife } from "next/cache";
import { getProfile } from "@/services/profile";
import { NAV_LINKS } from "@/lib/site";
import { pageTone } from "@/constants/tones";
import { Container } from "@/components/ui/Container";
import { ThemeSelect } from "./ThemeSelect";

export async function SiteFooter() {
  const profile = await getProfile();
  return (
    <footer className="mt-20 md:mt-28">
      <Container className="grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-2xl text-ink">{profile.name}</p>
          <p className="mt-2 max-w-sm text-base text-muted">{profile.designation}</p>
          <ThemeSelect className="mt-6" />
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow mb-4">Have a look around</p>
          <ul className="space-y-2 text-base">
            {NAV_LINKS.map((l) => (
              <li key={l.href} data-tone={pageTone(l.href)}>
                <Link href={l.href} className="link-underline text-ink-soft hover:text-tone">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="eyebrow mb-4">Find me elsewhere</p>
          <ul className="space-y-2 text-base">
            {profile.socials.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer me" className="link-underline text-ink-soft hover:text-tone">
                  {s.label}
                </a>
              </li>
            ))}
            {profile.email ? (
              <li>
                <a href={`mailto:${profile.email}`} className="link-underline text-ink-soft hover:text-tone">
                  {profile.email}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-rule py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>
          © <CopyrightYear /> {profile.name}
        </p>
        <p>{profile.location}</p>
      </Container>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
