/**
 * Site-wide constants. The production URL is the single source of truth for
 * canonical URLs, sitemap entries, and Open Graph URLs.
 */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const SITE_URL = rawUrl.replace(/\/+$/, "");

/** True only on the primary production deployment. Everything else is noindex. */
export const IS_INDEXABLE =
  process.env.VERCEL_ENV === "production" ||
  (!process.env.VERCEL_ENV && process.env.ALLOW_INDEXING === "true");

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const NAV_LINKS = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Writing" },
  { href: "/contact", label: "Contact" },
] as const;
