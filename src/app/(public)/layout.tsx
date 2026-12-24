import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getProfile } from "@/services/profile";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const siteTitle = profile.seo.title || `${profile.name} — ${profile.designation}`;
  const description = profile.seo.description || profile.intro;
  return {
    ...buildMetadata({ title: siteTitle, description, path: "/", image: profile.seo.ogImage || null }),
    title: { default: siteTitle, template: `%s — ${profile.name}` },
    applicationName: profile.name,
    authors: [{ name: profile.name }],
    creator: profile.name,
    keywords: profile.seo.keywords,
  };
}

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
