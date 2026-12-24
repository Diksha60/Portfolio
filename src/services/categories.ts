import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "@/lib/db";
import { withIds } from "@/lib/serialize";
import { Category } from "@/models/Category";
import type { CategoryDTO } from "@/types";
import { TAGS } from "./tags";

export async function getCategories(): Promise<CategoryDTO[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.categories);
  await connectDB();
  return withIds<CategoryDTO>(await Category.find().sort({ name: 1 }).lean());
}

export async function listCategoriesForAdmin(): Promise<CategoryDTO[]> {
  await connectDB();
  return withIds<CategoryDTO>(await Category.find().sort({ name: 1 }).lean());
}
