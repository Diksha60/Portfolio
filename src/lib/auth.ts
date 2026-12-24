import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isValidObjectId } from "mongoose";
import { connectDB } from "./db";
import { AppError } from "./errors";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, signSession, verifySession } from "./session";
import { env } from "@/config/env";
import { Admin } from "@/models/Admin";

export async function createSessionCookie(adminId: string): Promise<void> {
  const token = await signSession(adminId);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

/** Returns the signed-in admin or null. Verifies the token AND that the admin still exists. */
export async function getCurrentAdmin(): Promise<{ id: string; email: string } | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = await verifySession(token);
  if (!session || !isValidObjectId(session.sub)) return null;
  await connectDB();
  const admin = await Admin.findById(session.sub).select("email").lean();
  return admin ? { id: String(admin._id), email: admin.email } : null;
}

/** For pages: redirects to the login screen when not authenticated. */
export async function requireAdminPage(): Promise<{ id: string; email: string }> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** For server actions and route handlers: throws instead of redirecting. */
export async function requireAdmin(): Promise<{ id: string; email: string }> {
  const admin = await getCurrentAdmin();
  if (!admin) throw new AppError("You need to sign in again.", 401);
  return admin;
}
