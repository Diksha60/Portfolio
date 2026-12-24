import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { withId, withIds } from "@/lib/serialize";
import { Blog } from "@/models/Blog";
import "@/models/Category"; // registers the model for populate()
import type { Paginated, PostCard, PostDTO } from "@/types";
import { TAGS } from "./tags";
import { pageParams, paginate } from "./pagination";

const CARD_FIELDS = "-content -seo";
const PUBLISHED = { status: "published" } as const;
const CATEGORY = { path: "category", select: "name slug description" } as const;

export async function getPublishedPosts(): Promise<PostCard[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.posts, TAGS.categories);
  await connectDB();
  const docs = await Blog.find(PUBLISHED).select(CARD_FIELDS).populate(CATEGORY).sort({ publishedAt: -1 }).lean();
  return withIds<PostCard>(docs);
}

export async function getLatestPosts(limit = 3): Promise<PostCard[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.posts, TAGS.categories);
  await connectDB();
  const docs = await Blog.find(PUBLISHED)
    .select(CARD_FIELDS)
    .populate(CATEGORY)
    .sort({ publishedAt: -1 })
    .limit(limit)
    .lean();
  return withIds<PostCard>(docs);
}

export async function getPostBySlug(slug: string): Promise<PostDTO | null> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.posts, TAGS.post(slug), TAGS.categories);
  await connectDB();
  const doc = await Blog.findOne({ slug, ...PUBLISHED }).populate(CATEGORY).lean();
  return doc ? withId<PostDTO>(doc) : null;
}

export async function getPublishedPostSlugs(): Promise<{ slug: string; updatedAt: string }[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.posts);
  await connectDB();
  const docs = await Blog.find(PUBLISHED).select("slug updatedAt").lean();
  return docs.map((d) => ({ slug: d.slug, updatedAt: new Date(d.updatedAt).toISOString() }));
}

// ── Admin (uncached) ───────────────────────────────────────
export async function listPostsForAdmin(opts: { page?: number; q?: string; status?: string }): Promise<Paginated<PostCard>> {
  await connectDB();
  const { page, pageSize, skip } = pageParams(opts.page, 20);
  const filter: Record<string, unknown> = {};
  if (opts.status === "draft" || opts.status === "published") filter.status = opts.status;
  if (opts.q) filter.title = { $regex: opts.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  const [docs, total] = await Promise.all([
    Blog.find(filter).select(CARD_FIELDS).populate(CATEGORY).sort({ updatedAt: -1 }).skip(skip).limit(pageSize).lean(),
    Blog.countDocuments(filter),
  ]);
  return paginate(withIds<PostCard>(docs), total, page, pageSize);
}

export async function getPostForAdmin(id: string): Promise<PostDTO | null> {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  const doc = await Blog.findById(id).populate(CATEGORY).lean();
  return doc ? withId<PostDTO>(doc) : null;
}
