"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { clearSessionCookie, createSessionCookie } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp, hashIp } from "@/lib/request";
import type { ActionState } from "@/lib/errors";
import { loginSchema } from "@/lib/validations/auth";
import { str } from "@/lib/validations/helpers";
import { Admin } from "@/models/Admin";

// Compared against when the username is unknown, so response time doesn't reveal which usernames exist.
const DUMMY_HASH = "$2b$12$SFYmcZIy7Qeprg49SaAn6O3ZCzALsfK/Jv5B1rh2sYhGzw7vWOYXS";

function safeNext(value: string): string {
  return value.startsWith("/admin") && !value.startsWith("//") ? value : "/admin";
}

export async function login(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse({ username: str(formData, "username"), password: str(formData, "password") });
  if (!parsed.success) return { ok: false, message: "Enter your username and password.", values: { username: str(formData, "username") } };
  const { username, password } = parsed.data;

  const ip = hashIp(await getClientIp());
  const [byIp, byUsername] = await Promise.all([
    rateLimit(`login:ip:${ip}`, 10, 15 * 60),
    rateLimit(`login:user:${hashIp(username)}`, 5, 15 * 60),
  ]);
  if (!byIp.allowed || !byUsername.allowed) {
    const mins = Math.ceil(Math.max(byIp.retryAfterSeconds, byUsername.retryAfterSeconds) / 60);
    return { ok: false, message: `Too many attempts. Try again in about ${mins} minute${mins === 1 ? "" : "s"}.`, values: { username } };
  }

  await connectDB();
  const admin = await Admin.findOne({ username }).select("+passwordHash");
  const valid = await bcrypt.compare(password, admin?.passwordHash ?? DUMMY_HASH);
  if (!admin || !valid) return { ok: false, message: "That username and password don't match.", values: { username } };

  admin.lastLoginAt = new Date();
  await admin.save();
  await createSessionCookie(String(admin._id));
  redirect(safeNext(str(formData, "next")));
}

export async function logout(): Promise<void> {
  await clearSessionCookie();
  redirect("/admin/login");
}
