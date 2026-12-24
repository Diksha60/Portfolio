"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import type { ZodType } from "zod";
import type { Model } from "mongoose";
import { AppError, type ActionState } from "@/lib/errors";
import { categorySchema, certificationSchema, educationSchema, skillSchema } from "@/lib/validations/content";
import { echo, fieldErrors, num, str } from "@/lib/validations/helpers";
import { slugify } from "@/lib/utils";
import { Skill } from "@/models/Skill";
import { Category } from "@/models/Category";
import { Education } from "@/models/Education";
import { Certification } from "@/models/Certification";
import { Blog } from "@/models/Blog";
import { TAGS } from "@/services/tags";
import { adminAction, assertId } from "./guard";

type Kind = "skills" | "categories" | "education" | "certifications";

/* eslint-disable @typescript-eslint/no-explicit-any -- the four models share one generic save path */
const CONFIG: Record<Kind, { model: Model<any>; schema: ZodType; tag: string; read: (fd: FormData) => unknown; map?: (d: any) => unknown }> = {
  skills: {
    model: Skill,
    schema: skillSchema,
    tag: TAGS.skills,
    read: (fd) => ({ name: str(fd, "name"), group: str(fd, "group"), note: str(fd, "note"), order: num(fd, "order") ?? 0 }),
  },
  categories: {
    model: Category,
    schema: categorySchema,
    tag: TAGS.categories,
    read: (fd) => ({
      name: str(fd, "name"),
      slug: str(fd, "slug") || slugify(str(fd, "name")),
      description: str(fd, "description"),
    }),
  },
  education: {
    model: Education,
    schema: educationSchema,
    tag: TAGS.education,
    read: (fd) => ({
      institution: str(fd, "institution"),
      qualification: str(fd, "qualification"),
      field: str(fd, "field"),
      startYear: num(fd, "startYear"),
      endYear: num(fd, "endYear"),
      description: str(fd, "description"),
      order: num(fd, "order") ?? 0,
    }),
  },
  certifications: {
    model: Certification,
    schema: certificationSchema,
    tag: TAGS.certifications,
    read: (fd) => ({
      name: str(fd, "name"),
      issuer: str(fd, "issuer"),
      kind: str(fd, "kind") || "certification",
      date: str(fd, "date"),
      credentialUrl: str(fd, "credentialUrl"),
      description: str(fd, "description"),
    }),
    map: (d) => ({ ...d, date: d.date ? new Date(d.date) : null }),
  },
};
/* eslint-enable @typescript-eslint/no-explicit-any */

export async function saveTaxonomy(kind: Kind, id: string | null, _prev: ActionState, fd: FormData): Promise<ActionState> {
  const cfg = CONFIG[kind];
  if (!cfg) return { ok: false, message: "Unknown collection." };
  let done = false;
  const result = await adminAction(async () => {
    const parsed = cfg.schema.safeParse(cfg.read(fd));
    if (!parsed.success) {
      return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error), values: echo(fd) };
    }
    const data = cfg.map ? cfg.map(parsed.data) : parsed.data;
    if (id) {
      assertId(id);
      const updated = await cfg.model.findByIdAndUpdate(id, data as object, { runValidators: true });
      if (!updated) throw new AppError("That entry no longer exists.", 404);
    } else {
      await cfg.model.create(data as Record<string, unknown>);
    }
    updateTag(cfg.tag);
    if (kind === "categories") updateTag(TAGS.posts);
    done = true;
    return { ok: true };
  });
  if (done) redirect(`/admin/${kind}?saved=1`);
  return result;
}

export async function deleteTaxonomy(kind: Kind, id: string): Promise<ActionState> {
  const cfg = CONFIG[kind];
  if (!cfg) return { ok: false, message: "Unknown collection." };
  return adminAction(async () => {
    assertId(id);
    if (kind === "categories" && (await Blog.exists({ category: id }))) {
      throw new AppError("This category is used by posts. Move those posts to another category first.");
    }
    await cfg.model.findByIdAndDelete(id);
    updateTag(cfg.tag);
    if (kind === "categories") updateTag(TAGS.posts);
    return { ok: true, message: "Deleted." };
  });
}
