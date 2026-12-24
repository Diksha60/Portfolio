import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { withId, withIds } from "@/lib/serialize";
import { Skill } from "@/models/Skill";
import { Education } from "@/models/Education";
import { Certification } from "@/models/Certification";
import type { CertificationDTO, EducationDTO, SkillDTO } from "@/types";
import { TAGS } from "./tags";

export async function getSkills(): Promise<SkillDTO[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.skills);
  await connectDB();
  return withIds<SkillDTO>(await Skill.find().sort({ group: 1, order: 1, name: 1 }).lean());
}

export async function getEducation(): Promise<EducationDTO[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.education);
  await connectDB();
  return withIds<EducationDTO>(await Education.find().sort({ order: 1, endYear: -1 }).lean());
}

export async function getCertifications(): Promise<CertificationDTO[]> {
  "use cache";
  cacheLife("days");
  cacheTag(TAGS.certifications);
  await connectDB();
  return withIds<CertificationDTO>(await Certification.find().sort({ date: -1 }).lean());
}

// ── Admin (uncached) ───────────────────────────────────────
export async function listSkillsForAdmin(): Promise<SkillDTO[]> {
  await connectDB();
  return withIds<SkillDTO>(await Skill.find().sort({ group: 1, order: 1, name: 1 }).lean());
}
export async function listEducationForAdmin(): Promise<EducationDTO[]> {
  await connectDB();
  return withIds<EducationDTO>(await Education.find().sort({ order: 1, endYear: -1 }).lean());
}
export async function listCertificationsForAdmin(): Promise<CertificationDTO[]> {
  await connectDB();
  return withIds<CertificationDTO>(await Certification.find().sort({ date: -1 }).lean());
}
export async function getSkillForAdmin(id: string): Promise<SkillDTO | null> {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  const d = await Skill.findById(id).lean();
  return d ? withId<SkillDTO>(d) : null;
}
export async function getEducationForAdmin(id: string): Promise<EducationDTO | null> {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  const d = await Education.findById(id).lean();
  return d ? withId<EducationDTO>(d) : null;
}
export async function getCertificationForAdmin(id: string): Promise<CertificationDTO | null> {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  const d = await Certification.findById(id).lean();
  return d ? withId<CertificationDTO>(d) : null;
}
