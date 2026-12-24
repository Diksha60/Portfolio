/**
 * True only on the primary production deployment. Everything else is noindex.
 * Shared with next.config.ts, so it must not import app code.
 */
export const IS_INDEXABLE =
  process.env.VERCEL_ENV === "production" ||
  (!process.env.VERCEL_ENV && process.env.ALLOW_INDEXING === "true");
