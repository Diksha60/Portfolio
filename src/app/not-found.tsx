import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Container className="grid min-h-[60vh] gap-10 py-24 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">
            <span className="text-accent">Error 404</span> — Not found
          </p>
          <div className="md:col-span-9">
            <h1 className="font-display text-display-lg font-normal text-ink">
              This page isn&apos;t in <em className="text-accent">the notes.</em>
            </h1>
            <p className="mt-8 max-w-[48ch] text-lg text-muted">
              The link may be out of date, or the page has moved. These are good places to pick up from:
            </p>
            <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <li>
                <ButtonLink href="/">Back to home</ButtonLink>
              </li>
              {[
                ["/projects", "Projects"],
                ["/blog", "Writing"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="link-underline text-sm text-ink hover:text-accent">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
