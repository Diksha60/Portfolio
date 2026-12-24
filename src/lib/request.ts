import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { env } from "@/config/env";

export async function getClientIp(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  return (forwarded?.split(",")[0] ?? h.get("x-real-ip") ?? "unknown").trim();
}

/** One-way hash so raw IPs are never stored. */
export function hashIp(ip: string): string {
  return createHash("sha256")
    .update(`${ip}:${env.AUTH_SECRET}`)
    .digest("hex")
    .slice(0, 32);
}

export async function getUserAgent(): Promise<string> {
  return ((await headers()).get("user-agent") ?? "").slice(0, 400);
}
