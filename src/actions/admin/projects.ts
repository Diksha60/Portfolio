"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { AppError, type ActionState } from "@/lib/errors";
import { projectSchema } from "@/lib/validations/content";
import { bool, echo, fieldErrors, gallery, image, lines, list, num, seo, str } from "@/lib/validations/helpers";
import { slugify } from "@/lib/utils";
import { Project } from "@/models/Project";
import { TAGS } from "@/services/tags";
import { adminAction, assertId } from "./guard";

function invalidate(...slugs: (string | undefined)[]) {
  updateTag(TAGS.projects);
  for (const s of slugs) if (s) updateTag(TAGS.project(s));
}

export async function saveProject(id: string | null, _prev: ActionState, fd: FormData): Promise<ActionState> {
  let createdId: string | null = null;
  const result = await adminAction(async () => {
    const parsed = projectSchema.safeParse({
      title: str(fd, "title"),
      slug: str(fd, "slug") || slugify(str(fd, "title")),
      summary: str(fd, "summary"),
      category: str(fd, "category"),
      kind: str(fd, "kind") || "website",
      technologies: list(fd, "technologies"),
      year: num(fd, "year"),
      thumbnail: image(fd, "thumbnail"),
      heroImage: image(fd, "heroImage"),
      gallery: gallery(fd, "gallery"),
      role: str(fd, "role"),
      overview: str(fd, "overview"),
      problem: str(fd, "problem"),
      solution: str(fd, "solution"),
      features: lines(fd, "features"),
      challenges: str(fd, "challenges"),
      results: str(fd, "results"),
      liveUrl: str(fd, "liveUrl"),
      repoUrl: str(fd, "repoUrl"),
      featured: bool(fd, "featured"),
      published: bool(fd, "published"),
      order: num(fd, "order") ?? 0,
      seo: seo(fd),
    });
    if (!parsed.success) {
      return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error), values: echo(fd) };
    }
    if (id) {
      assertId(id);
      const before = await Project.findByIdAndUpdate(id, parsed.data, { runValidators: true }).select("slug").lean();
      if (!before) throw new AppError("That project no longer exists.", 404);
      invalidate(before.slug, parsed.data.slug);
      return { ok: true, message: "Project saved." };
    }
    const doc = await Project.create(parsed.data);
    invalidate(parsed.data.slug);
    createdId = String(doc._id);
    return { ok: true };
  });
  if (!result.ok && result.fieldErrors?.slug) result.values = echo(fd);
  if (createdId) redirect(`/admin/projects/${createdId}?created=1`);
  return result;
}

export async function deleteProject(id: string): Promise<ActionState> {
  const result = await adminAction(async () => {
    assertId(id);
    const doc = await Project.findByIdAndDelete(id).select("slug").lean();
    invalidate(doc?.slug);
    return { ok: true };
  });
  if (result.ok) redirect("/admin/projects");
  return result;
}

export async function toggleProjectFlag(id: string, flag: "published" | "featured"): Promise<ActionState> {
  return adminAction(async () => {
    assertId(id);
    const doc = await Project.findById(id).select(`slug ${flag}`);
    if (!doc) throw new AppError("That project no longer exists.", 404);
    doc.set(flag, !doc.get(flag));
    await doc.save();
    invalidate(doc.slug);
    return { ok: true };
  });
}
