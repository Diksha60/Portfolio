import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "@/lib/db";
import { withId } from "@/lib/serialize";
import { Profile } from "@/models/Profile";
import { PLACEHOLDER_PROFILE } from "@/constants/placeholder";
import type { ProfileDTO } from "@/types";
import { TAGS } from "./tags";

async function readProfile(): Promise<ProfileDTO> {
  await connectDB();
  const doc = await Profile.findOne({ key: "main" }).lean();
  if (!doc) return PLACEHOLDER_PROFILE;
  const { key: _key, ...rest } = withId<ProfileDTO & { key?: string }>(doc);
  void _key;
  return { ...PLACEHOLDER_PROFILE, ...rest };
}

export async function getProfile(): Promise<ProfileDTO> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.profile);
  return readProfile();
}

/** Uncached, for the admin editor. */
export async function getProfileForAdmin(): Promise<ProfileDTO> {
  return readProfile();
}
