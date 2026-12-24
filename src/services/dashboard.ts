import "server-only";
import { connectDB } from "@/lib/db";
import { withIds } from "@/lib/serialize";
import { Project } from "@/models/Project";
import { Blog } from "@/models/Blog";
import { ContactMessage } from "@/models/ContactMessage";
import { Experience } from "@/models/Experience";
import type { ContactMessageDTO } from "@/types";

export async function getDashboardStats() {
  await connectDB();
  const [projects, publishedProjects, posts, drafts, messages, unread, experience, recent] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ published: true }),
    Blog.countDocuments(),
    Blog.countDocuments({ status: "draft" }),
    ContactMessage.countDocuments(),
    ContactMessage.countDocuments({ read: false }),
    Experience.countDocuments(),
    ContactMessage.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);
  return {
    projects,
    publishedProjects,
    posts,
    drafts,
    messages,
    unread,
    experience,
    recentMessages: withIds<ContactMessageDTO>(recent),
  };
}
