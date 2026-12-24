/**
 * The site's colour families. Each top-level page owns one, so the nav, the page
 * header and links to that page always share a colour. Values live in globals.css.
 */
export const TONES = ["sun", "sky", "leaf", "plum", "coral"] as const;
export type Tone = (typeof TONES)[number];

export const PAGE_TONES: Record<string, Tone> = {
  "/projects": "sky",
  "/about": "sun",
  "/experience": "leaf",
  "/blog": "plum",
  "/contact": "coral",
};

export function pageTone(href: string): Tone {
  return PAGE_TONES[href] ?? "coral";
}

/** Same label, same colour, everywhere it appears (project types, article categories). */
export function toneFor(label: string | null | undefined): Tone {
  if (!label) return "sky";
  let hash = 0;
  for (const ch of label.toLowerCase()) hash = (hash * 53 + ch.charCodeAt(0)) >>> 0;
  return TONES[hash % TONES.length];
}
