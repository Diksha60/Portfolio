import Link from "next/link";
import { Suspense } from "react";
import { getProfile } from "@/services/profile";
import { Container } from "@/components/ui/Container";
import { NavLinks, NavLinksStatic } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export async function SiteHeader() {
  const profile = await getProfile();
  return (
    <header className="sticky top-0 z-30 bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3">
          <span
            aria-hidden
            className="grid size-9 place-items-center rounded-full bg-accent text-sm font-semibold text-on-accent transition-transform duration-300 group-hover:-rotate-12"
          >
            {initials(profile.name)}
          </span>
          <span className="sr-only text-base font-medium tracking-tight sm:not-sr-only">{profile.name}</span>
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <Suspense fallback={<NavLinksStatic />}>
            <NavLinks />
          </Suspense>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Suspense fallback={null}>
            <MobileMenu email={profile.email} />
          </Suspense>
        </div>
      </Container>
    </header>
  );
}
