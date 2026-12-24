import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { withId, withIds } from "@/lib/serialize";
import { Experience } from "@/models/Experience";
import type { ExperienceDTO } from "@/types";
import { TAGS } from "./tags";

const SORT = { current: -1, startDate: -1, order: 1 } as const;

export async function getExperience(): Promise<ExperienceDTO[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.experience);
  await connectDB();
  return withIds<ExperienceDTO>(await Experience.find().sort(SORT).lean());
}

export async function listExperienceForAdmin(): Promise<ExperienceDTO[]> {
  await connectDB();
  return withIds<ExperienceDTO>(await Experience.find().sort(SORT).lean());
}

export async function getExperienceForAdmin(id: string): Promise<ExperienceDTO | null> {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  const doc = await Experience.findById(id).lean();
  return doc ? withId<ExperienceDTO>(doc) : null;
}
