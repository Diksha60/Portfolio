import { ApiError, api } from "./client";

const UPLOAD_TIMEOUT_MS = 60_000;

/** Uploads an image as the signed-in admin and returns its public URL. */
export async function uploadImage(file: File, folder = "uploads"): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  body.append("folder", folder);
  const { data } = await api.post<{ url?: string }>("/admin/upload", body, {
    timeout: UPLOAD_TIMEOUT_MS,
  });
  if (!data.url) throw new ApiError("Upload failed.");
  return data.url;
}
