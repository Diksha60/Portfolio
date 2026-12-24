import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { put } from "@vercel/blob";
import { env } from "@/config/env";
import { requireAdmin } from "@/lib/auth";
import { AppError } from "@/lib/errors";

const MAX_BYTES = 5 * 1024 * 1024;
// SVG is deliberately excluded: it can carry script.
const ALLOWED: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

function sameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** Authenticated image upload → Vercel Blob (or /public/uploads in local dev without a Blob token). */
export async function POST(request: NextRequest) {
  try {
    if (!sameOrigin(request)) throw new AppError("Cross-origin request blocked.", 403);
    await requireAdmin();

    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) throw new AppError("No file received.");
    const ext = ALLOWED[file.type];
    if (!ext) throw new AppError("Use a JPG, PNG, WebP, AVIF or GIF image.");
    if (file.size > MAX_BYTES) throw new AppError("Images must be 5 MB or smaller.");

    const base = (form.get("folder") === "blog" ? "blog" : "uploads") + "/";
    const name = `${base}${randomUUID()}.${ext}`;

    if (env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put(name, file, { access: "public", contentType: file.type });
      return NextResponse.json({ url: blob.url });
    }
    if (env.NODE_ENV === "production") {
      throw new AppError("Uploads need BLOB_READ_WRITE_TOKEN. Add Vercel Blob storage to the project.", 501);
    }
    // Local development fallback.
    const dir = path.join(process.cwd(), "public", "uploads");
    await mkdir(dir, { recursive: true });
    const fileName = path.basename(name);
    await writeFile(path.join(dir, fileName), Buffer.from(await file.arrayBuffer()));
    return NextResponse.json({ url: `/uploads/${fileName}` });
  } catch (error) {
    if (error instanceof AppError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("[upload]", error);
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
