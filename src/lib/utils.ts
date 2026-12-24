export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const monthFmt = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(value: string | Date | null | undefined): string {
  if (!value) return "";
  return dateFmt.format(new Date(value));
}

export function formatMonth(value: string | Date | null | undefined): string {
  if (!value) return "";
  return monthFmt.format(new Date(value));
}

export function formatPeriod(start: string | null, end: string | null, current: boolean): string {
  const from = formatMonth(start);
  const to = current ? "Present" : formatMonth(end);
  return to ? `${from} — ${to}` : from;
}

export function yearOf(value: string | null | undefined): string {
  return value ? String(new Date(value).getUTCFullYear()) : "";
}

/** ~225 wpm, minimum 1 minute. Strips code fences and markdown syntax roughly. */
export function readingTime(markdown: string): number {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`\[\]()!-]/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

export function padIndex(i: number): string {
  return String(i + 1).padStart(2, "0");
}

export function isSvg(src: string): boolean {
  return /\.svg(\?.*)?$/i.test(src);
}
