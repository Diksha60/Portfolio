import { z } from "zod";

/** Optional URL: empty string allowed; otherwise must be http(s) or a site-relative path. */
export const optionalUrl = z
  .string()
  .trim()
  .max(1000)
  .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v) || /^\/[^\s]*$/.test(v), "Enter a valid URL.");

export const slugField = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Slug is required.")
  .max(96)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens.");

export const imageField = z
  .object({ url: optionalUrl, alt: z.string().trim().max(300) })
  .transform((v) => (v.url ? v : null))
  .nullable();

export const seoField = z.object({
  title: z.string().trim().max(70, "Keep SEO titles under 70 characters.").default(""),
  description: z.string().trim().max(170, "Keep SEO descriptions under 170 characters.").default(""),
  ogImage: optionalUrl.default(""),
});

/** Strips ASCII control characters (keeps tabs/newlines). */
export function clean(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

// ── FormData readers ───────────────────────────────────────
export function str(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? clean(v) : "";
}

export function bool(fd: FormData, key: string): boolean {
  const v = fd.get(key);
  return v === "on" || v === "true" || v === "1";
}

/** One entry per line, trimmed, blanks dropped. */
export function lines(fd: FormData, key: string): string[] {
  return str(fd, key)
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Comma- or newline-separated list, de-duplicated. */
export function list(fd: FormData, key: string): string[] {
  return [
    ...new Set(
      str(fd, key)
        .split(/[,\n]/)
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  ];
}

export function num(fd: FormData, key: string): number | null {
  const v = str(fd, key).trim();
  if (v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export function image(fd: FormData, prefix: string) {
  return { url: str(fd, `${prefix}.url`), alt: str(fd, `${prefix}.alt`) };
}

export function seo(fd: FormData) {
  return { title: str(fd, "seo.title"), description: str(fd, "seo.description"), ogImage: str(fd, "seo.ogImage") };
}

/** "Label | https://url" per line → [{label,url}] */
export function pairs(fd: FormData, key: string): { label: string; url: string }[] {
  return lines(fd, key).map((line) => {
    const [label = "", ...rest] = line.split("|");
    return { label: label.trim(), url: rest.join("|").trim() };
  });
}

/** "url | alt | caption" per line → gallery */
export function gallery(fd: FormData, key: string) {
  return lines(fd, key).map((line) => {
    const [url = "", alt = "", caption = ""] = line.split("|").map((s) => s.trim());
    return { url, alt, caption };
  });
}

/** Flattens Zod issues into a { field: [messages] } map. */
export function fieldErrors(error: z.ZodError): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    (out[key] ??= []).push(issue.message);
  }
  return out;
}

/** Captures submitted string values so a failed form can re-render with input intact. */
export function echo(fd: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of fd.entries()) {
    if (typeof v === "string" && !k.startsWith("$ACTION")) out[k] = v;
  }
  return out;
}
