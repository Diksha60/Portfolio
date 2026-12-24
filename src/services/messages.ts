import "server-only";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { withId, withIds } from "@/lib/serialize";
import { ContactMessage } from "@/models/ContactMessage";
import type { ContactMessageDTO, Paginated } from "@/types";
import { pageParams, paginate } from "./pagination";

export async function listMessages(opts: { page?: number; filter?: string }): Promise<Paginated<ContactMessageDTO>> {
  await connectDB();
  const { page, pageSize, skip } = pageParams(opts.page, 25);
  const filter = opts.filter === "unread" ? { read: false } : opts.filter === "read" ? { read: true } : {};
  const [docs, total] = await Promise.all([
    ContactMessage.find(filter).sort({ createdAt: -1 }).skip(skip).limit(pageSize).lean(),
    ContactMessage.countDocuments(filter),
  ]);
  return paginate(withIds<ContactMessageDTO>(docs), total, page, pageSize);
}

export async function getMessage(id: string): Promise<ContactMessageDTO | null> {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  const doc = await ContactMessage.findById(id).lean();
  return doc ? withId<ContactMessageDTO>(doc) : null;
}
