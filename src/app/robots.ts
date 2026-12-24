import type { MetadataRoute } from "next";
import { IS_INDEXABLE } from "@/config/indexing";
import { SITE_URL, absoluteUrl } from "@/lib/site";

/** Production allows crawling (except admin/API). Every other deployment blocks everything. */
export default function robots(): MetadataRoute.Robots {
  if (!IS_INDEXABLE) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
