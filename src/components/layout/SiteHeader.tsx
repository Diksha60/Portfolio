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
    <header className="sticky top-0 z-30 border-b border-rule/70 bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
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
            className="grid size-8 place-items-center rounded-full border border-ink font-mono text-[0.65rem] tracking-wider transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
          >
            {initials(profile.name)}
          </span>
          <span className="sr-only text-sm font-medium tracking-tight sm:not-sr-only">{profile.name}</span>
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
