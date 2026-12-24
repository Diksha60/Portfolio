import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { getPublishedProjectSlugs } from "@/services/projects";
import { getPublishedPostSlugs } from "@/services/posts";
import { getProfile } from "@/services/profile";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts, profile] = await Promise.all([
    getPublishedProjectSlugs(),
    getPublishedPostSlugs(),
    getProfile(),
  ]);
  const latest = (dates: string[]) =>
    dates.length ? new Date(Math.max(...dates.map((d) => Date.parse(d)))) : new Date(profile.updatedAt);

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: new Date(profile.updatedAt), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/about"), lastModified: new Date(profile.updatedAt), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/projects"), lastModified: latest(projects.map((p) => p.updatedAt)), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/experience"), changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/blog"), lastModified: latest(posts.map((p) => p.updatedAt)), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.5 },
  ];

  return [
    ...staticPages,
    ...projects.map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}`),
      lastModified: new Date(p.updatedAt),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: new Date(p.updatedAt),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
