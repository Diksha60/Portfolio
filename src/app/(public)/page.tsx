import type { Metadata } from "next";
import { getProfile } from "@/services/profile";
import { getFeaturedProjects } from "@/services/projects";
import { getSkills } from "@/services/about";
import { getExperience } from "@/services/experience";
import { getLatestPosts } from "@/services/posts";
import { buildMetadata, personJsonLd, websiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Expertise } from "@/components/sections/Expertise";
import { ExperiencePreview } from "@/components/sections/ExperiencePreview";
import { LatestArticles } from "@/components/sections/LatestArticles";
import { ContactCTA } from "@/components/sections/ContactCTA";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return buildMetadata({
    title: profile.seo.title || `${profile.name} — ${profile.designation}`,
    absoluteTitle: true,
    description: profile.seo.description || profile.intro,
    path: "/",
    image: profile.seo.ogImage || null,
    type: "profile",
  });
}

export default async function HomePage() {
  const [profile, projects, skills, experience, posts] = await Promise.all([
    getProfile(),
    getFeaturedProjects(5),
    getSkills(),
    getExperience(),
    getLatestPosts(4),
  ]);

  return (
    <>
      <JsonLd graph={[websiteJsonLd(profile), personJsonLd(profile)]} />
      <Hero profile={profile} />
      <AboutPreview profile={profile} />
      <FeaturedWork projects={projects} />
      <Expertise skills={skills} />
      <ExperiencePreview items={experience} />
      <LatestArticles posts={posts} />
      <div className="mt-8 md:mt-16">
        <ContactCTA profile={profile} />
      </div>
    </>
  );
}
