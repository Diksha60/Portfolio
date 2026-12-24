import type { Metadata } from "next";
import { absoluteUrl, SITE_URL } from "./site";
import type { PostDTO, ProfileDTO, ProjectDTO } from "@/types";

type BuildMetaInput = {
  title?: string;
  description?: string;
  path: string;
  image?: string | null;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string | null;
  modifiedTime?: string;
  tags?: string[];
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

/** One place to build page metadata so canonical/OG/Twitter never drift apart. */
export function buildMetadata(input: BuildMetaInput): Metadata {
  const url = absoluteUrl(input.path);
  const images = input.image
    ? [{ url: absoluteUrl(input.image), alt: input.imageAlt ?? input.title ?? "" }]
    : undefined;
  return {
    title: input.title ? (input.absoluteTitle ? { absolute: input.title } : input.title) : undefined,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: input.title,
      description: input.description,
      type: input.type ?? "website",
      ...(images ? { images } : {}),
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime ?? undefined,
            modifiedTime: input.modifiedTime,
            tags: input.tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      ...(images ? { images: images.map((i) => i.url) } : {}),
    },
    ...(input.noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

// ── JSON-LD builders ───────────────────────────────────────
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Compact author node for pages that don't carry the full Person entity. */
export function authorRef(profile: ProfileDTO) {
  return { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: absoluteUrl("/about") };
}

export function personJsonLd(profile: ProfileDTO) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    url: SITE_URL,
    ...(profile.designation ? { jobTitle: profile.designation } : {}),
    ...(profile.intro ? { description: profile.intro } : {}),
    ...(profile.avatar?.url ? { image: absoluteUrl(profile.avatar.url) } : {}),
    ...(profile.email ? { email: `mailto:${profile.email}` } : {}),
    ...(profile.location ? { address: { "@type": "PostalAddress", addressLocality: profile.location } } : {}),
    ...(profile.socials.length ? { sameAs: profile.socials.map((s) => s.url) } : {}),
  };
}

export function websiteJsonLd(profile: ProfileDTO) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: profile.name,
    ...(profile.seo.description || profile.intro ? { description: profile.seo.description || profile.intro } : {}),
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

export function profilePageJsonLd(profile: ProfileDTO) {
  return {
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/about#profilepage`,
    url: absoluteUrl("/about"),
    name: `About ${profile.name}`,
    isPartOf: { "@id": WEBSITE_ID },
    dateModified: profile.updatedAt,
    mainEntity: personJsonLd(profile),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function projectJsonLd(project: ProjectDTO, profile: ProfileDTO) {
  const image = project.heroImage?.url || project.thumbnail?.url;
  const common = {
    name: project.title,
    description: project.seo.description || project.summary,
    url: absoluteUrl(`/projects/${project.slug}`),
    ...(image ? { image: absoluteUrl(image) } : {}),
    author: authorRef(profile),
    creator: { "@id": PERSON_ID },
    ...(project.year ? { dateCreated: String(project.year) } : {}),
    dateModified: project.updatedAt,
    keywords: project.technologies.join(", "),
    ...(project.category ? { genre: project.category } : {}),
  };
  if (project.kind === "application") {
    return {
      "@type": "SoftwareApplication",
      ...common,
      applicationCategory: "WebApplication",
      operatingSystem: "Web",
      ...(project.liveUrl ? { installUrl: project.liveUrl } : {}),
    };
  }
  return {
    "@type": "CreativeWork",
    ...common,
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  };
}

export function blogPostingJsonLd(post: PostDTO, profile: ProfileDTO) {
  return {
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(`/blog/${post.slug}`)}#article`,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    headline: post.title,
    description: post.seo.description || post.excerpt,
    ...(post.cover?.url ? { image: absoluteUrl(post.cover.url) } : {}),
    datePublished: post.publishedAt ?? post.createdAt,
    dateModified: post.updatedAt,
    author: authorRef(profile),
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    ...(post.category ? { articleSection: post.category.name } : {}),
    ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
    wordCount: post.content.split(/\s+/).filter(Boolean).length,
    inLanguage: "en",
  };
}
