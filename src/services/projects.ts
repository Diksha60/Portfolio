import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { withId, withIds } from "@/lib/serialize";
import { Project } from "@/models/Project";
import type { Paginated, ProjectCard, ProjectDTO } from "@/types";
import { TAGS } from "./tags";
import { pageParams, paginate } from "./pagination";

const CARD_FIELDS = "title slug summary category technologies year thumbnail liveUrl repoUrl featured";
const PUBLIC_SORT = { featured: -1, order: 1, year: -1, createdAt: -1 } as const;

export async function getPublishedProjects(): Promise<ProjectCard[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.projects);
  await connectDB();
  const docs = await Project.find({ published: true }).select(CARD_FIELDS).sort(PUBLIC_SORT).lean();
  return withIds<ProjectCard>(docs);
}

export async function getFeaturedProjects(limit = 4): Promise<ProjectCard[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.projects);
  await connectDB();
  const docs = await Project.find({ published: true, featured: true })
    .select(CARD_FIELDS)
    .sort(PUBLIC_SORT)
    .limit(limit)
    .lean();
  return withIds<ProjectCard>(docs);
}

export async function getProjectBySlug(slug: string): Promise<ProjectDTO | null> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.projects, TAGS.project(slug));
  await connectDB();
  const doc = await Project.findOne({ slug, published: true }).lean();
  return doc ? withId<ProjectDTO>(doc) : null;
}

export async function getPublishedProjectSlugs(): Promise<{ slug: string; updatedAt: string }[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.projects);
  await connectDB();
  const docs = await Project.find({ published: true }).select("slug updatedAt").lean();
  return docs.map((d) => ({ slug: d.slug, updatedAt: new Date(d.updatedAt).toISOString() }));
}

/** Related = same category first, then shared technologies. */
export async function getRelatedProjects(project: ProjectDTO, limit = 3): Promise<ProjectCard[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.projects);
  await connectDB();
  const docs = await Project.find({
    published: true,
    slug: { $ne: project.slug },
    $or: [{ category: project.category }, { technologies: { $in: project.technologies } }],
  })
    .select(CARD_FIELDS)
    .limit(12)
    .lean();
  const cards = withIds<ProjectCard>(docs);
  const score = (c: ProjectCard) =>
    (c.category === project.category ? 10 : 0) +
    c.technologies.filter((t) => project.technologies.includes(t)).length;
  return cards.sort((a, b) => score(b) - score(a)).slice(0, limit);
}

// ── Admin (uncached) ───────────────────────────────────────
export async function listProjectsForAdmin(opts: { page?: number; q?: string }): Promise<Paginated<ProjectDTO>> {
  await connectDB();
  const { page, pageSize, skip } = pageParams(opts.page, 20);
  const filter = opts.q
    ? { title: { $regex: opts.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }
    : {};
  const [docs, total] = await Promise.all([
    Project.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(pageSize).lean(),
    Project.countDocuments(filter),
  ]);
  return paginate(withIds<ProjectDTO>(docs), total, page, pageSize);
}

export async function getProjectForAdmin(id: string): Promise<ProjectDTO | null> {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  const doc = await Project.findById(id).lean();
  return doc ? withId<ProjectDTO>(doc) : null;
}
