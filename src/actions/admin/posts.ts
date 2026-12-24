"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { isValidObjectId } from "mongoose";
import { AppError, type ActionState } from "@/lib/errors";
import { postSchema } from "@/lib/validations/content";
import { bool, echo, fieldErrors, image, list, seo, str } from "@/lib/validations/helpers";
import { readingTime, slugify } from "@/lib/utils";
import { Blog } from "@/models/Blog";
import { TAGS } from "@/services/tags";
import { adminAction, assertId } from "./guard";

function invalidate(...slugs: (string | undefined)[]) {
  updateTag(TAGS.posts);
  for (const s of slugs) if (s) updateTag(TAGS.post(s));
}

export async function savePost(id: string | null, _prev: ActionState, fd: FormData): Promise<ActionState> {
  let createdId: string | null = null;
  const result = await adminAction(async () => {
    const parsed = postSchema.safeParse({
      title: str(fd, "title"),
      slug: str(fd, "slug") || slugify(str(fd, "title")),
      excerpt: str(fd, "excerpt"),
      content: str(fd, "content"),
      cover: image(fd, "cover"),
      category: str(fd, "category"),
      tags: list(fd, "tags").map((t) => t.toLowerCase()),
      status: str(fd, "status") || "draft",
      featured: bool(fd, "featured"),
      publishedAt: str(fd, "publishedAt"),
      seo: seo(fd),
    });
    if (!parsed.success) {
      return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error), values: echo(fd) };
    }
    const d = parsed.data;
    const data = {
      ...d,
      category: d.category && isValidObjectId(d.category) ? d.category : null,
      // Publishing without a date stamps "now"; drafts keep whatever was entered.
      publishedAt: d.publishedAt ? new Date(d.publishedAt) : d.status === "published" ? new Date() : null,
      readingTime: readingTime(d.content),
    };
    if (id) {
      assertId(id);
      const before = await Blog.findByIdAndUpdate(id, data, { runValidators: true }).select("slug").lean();
      if (!before) throw new AppError("That post no longer exists.", 404);
      invalidate(before.slug, d.slug);
      return { ok: true, message: d.status === "published" ? "Post saved and published." : "Draft saved." };
    }
    const doc = await Blog.create(data);
    invalidate(d.slug);
    createdId = String(doc._id);
    return { ok: true };
  });
  if (createdId) redirect(`/admin/blog/${createdId}?created=1`);
  return result;
}

export async function deletePost(id: string): Promise<ActionState> {
  const result = await adminAction(async () => {
    assertId(id);
    const doc = await Blog.findByIdAndDelete(id).select("slug").lean();
    invalidate(doc?.slug);
    return { ok: true };
  });
  if (result.ok) redirect("/admin/blog");
  return result;
}

export async function togglePostStatus(id: string): Promise<ActionState> {
  return adminAction(async () => {
    assertId(id);
    const doc = await Blog.findById(id);
    if (!doc) throw new AppError("That post no longer exists.", 404);
    doc.status = doc.status === "published" ? "draft" : "published";
    if (doc.status === "published" && !doc.publishedAt) doc.publishedAt = new Date();
    await doc.save();
    invalidate(doc.slug);
    return { ok: true };
  });
}
