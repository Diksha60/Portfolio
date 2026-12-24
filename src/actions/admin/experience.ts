"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { AppError, type ActionState } from "@/lib/errors";
import { experienceSchema } from "@/lib/validations/content";
import { bool, echo, fieldErrors, lines, list, num, str } from "@/lib/validations/helpers";
import { Experience } from "@/models/Experience";
import { TAGS } from "@/services/tags";
import { adminAction, assertId } from "./guard";

export async function saveExperience(id: string | null, _prev: ActionState, fd: FormData): Promise<ActionState> {
  let done = false;
  const result = await adminAction(async () => {
    const parsed = experienceSchema.safeParse({
      company: str(fd, "company"),
      companyUrl: str(fd, "companyUrl"),
      role: str(fd, "role"),
      location: str(fd, "location"),
      employmentType: str(fd, "employmentType"),
      startDate: str(fd, "startDate"),
      endDate: str(fd, "endDate"),
      current: bool(fd, "current"),
      summary: str(fd, "summary"),
      responsibilities: lines(fd, "responsibilities"),
      achievements: lines(fd, "achievements"),
      technologies: list(fd, "technologies"),
      order: num(fd, "order") ?? 0,
    });
    if (!parsed.success) {
      return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error), values: echo(fd) };
    }
    const d = parsed.data;
    const data = {
      ...d,
      startDate: new Date(d.startDate),
      endDate: d.current || !d.endDate ? null : new Date(d.endDate),
    };
    if (id) {
      assertId(id);
      const updated = await Experience.findByIdAndUpdate(id, data, { runValidators: true });
      if (!updated) throw new AppError("That entry no longer exists.", 404);
    } else {
      await Experience.create(data);
    }
    updateTag(TAGS.experience);
    done = true;
    return { ok: true, message: "Saved." };
  });
  if (done) redirect("/admin/experience?saved=1");
  return result;
}

export async function deleteExperience(id: string): Promise<ActionState> {
  const result = await adminAction(async () => {
    assertId(id);
    await Experience.findByIdAndDelete(id);
    updateTag(TAGS.experience);
    return { ok: true };
  });
  if (result.ok) redirect("/admin/experience");
  return result;
}
