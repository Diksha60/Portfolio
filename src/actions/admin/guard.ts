import "server-only";
import { isValidObjectId } from "mongoose";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { AppError, toActionError, type ActionState } from "@/lib/errors";

/** Every admin mutation runs through here: auth → DB → error mapping. */
export async function adminAction(run: () => Promise<ActionState>): Promise<ActionState> {
  try {
    await requireAdmin();
    await connectDB();
    return await run();
  } catch (error) {
    // Let Next.js redirect/notFound signals propagate.
    if (error && typeof error === "object" && "digest" in error) throw error;
    return toActionError(error);
  }
}

export function assertId(id: string | null | undefined): asserts id is string {
  if (!id || !isValidObjectId(id)) throw new AppError("Invalid record id.", 400);
}
