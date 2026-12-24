"use server";

import { updateTag } from "next/cache";
import type { ActionState } from "@/lib/errors";
import { profileSchema } from "@/lib/validations/content";
import { echo, fieldErrors, image, lines, list, pairs, str } from "@/lib/validations/helpers";
import { Profile } from "@/models/Profile";
import { TAGS } from "@/services/tags";
import { adminAction } from "./guard";

export async function saveProfile(_prev: ActionState, fd: FormData): Promise<ActionState> {
  return adminAction(async () => {
    const parsed = profileSchema.safeParse({
      name: str(fd, "name"),
      designation: str(fd, "designation"),
      headline: str(fd, "headline"),
      intro: str(fd, "intro"),
      availability: str(fd, "availability") || "available",
      availabilityNote: str(fd, "availabilityNote"),
      location: str(fd, "location"),
      timezone: str(fd, "timezone") || "Asia/Kathmandu",
      email: str(fd, "email"),
      currentFocus: str(fd, "currentFocus"),
      avatar: image(fd, "avatar"),
      aboutPreview: str(fd, "aboutPreview"),
      about: {
        introduction: str(fd, "about.introduction"),
        background: str(fd, "about.background"),
        philosophy: str(fd, "about.philosophy"),
        journey: str(fd, "about.journey"),
        interests: str(fd, "about.interests"),
        personal: str(fd, "about.personal"),
      },
      principles: lines(fd, "principles").map((line) => {
        const [title = "", ...body] = line.split("|");
        return { title: title.trim(), body: body.join("|").trim() };
      }),
      socials: pairs(fd, "socials"),
      resumeUrl: str(fd, "resumeUrl"),
      seo: {
        title: str(fd, "seo.title"),
        description: str(fd, "seo.description"),
        ogImage: str(fd, "seo.ogImage"),
        keywords: list(fd, "seo.keywords"),
      },
    });
    if (!parsed.success) {
      return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: fieldErrors(parsed.error), values: echo(fd) };
    }
    await Profile.findOneAndUpdate({ key: "main" }, { key: "main", ...parsed.data }, { upsert: true, runValidators: true });
    updateTag(TAGS.profile);
    return { ok: true, message: "Profile saved. The public site is updated." };
  });
}
