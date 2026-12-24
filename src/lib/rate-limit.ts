import "server-only";
import { connectDB } from "./db";
import { RateLimit } from "@/models/RateLimit";

type Result = { allowed: boolean; remaining: number; retryAfterSeconds: number };

/**
 * Fixed-window rate limiter persisted in MongoDB, so it holds across
 * serverless instances. Expired windows are removed by a TTL index.
 */
export async function rateLimit(key: string, limit: number, windowSeconds: number): Promise<Result> {
  await connectDB();
  const windowMs = windowSeconds * 1000;
  const now = Date.now();
  const bucket = Math.floor(now / windowMs);
  const expiresAt = new Date((bucket + 1) * windowMs);
  const doc = await RateLimit.findOneAndUpdate(
    { key: `${key}:${bucket}` },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt } },
    { upsert: true, returnDocument: "after", lean: true },
  );
  const count = doc?.count ?? 1;
  return {
    allowed: count <= limit,
    remaining: Math.max(0, limit - count),
    retryAfterSeconds: Math.ceil((expiresAt.getTime() - now) / 1000),
  };
}
