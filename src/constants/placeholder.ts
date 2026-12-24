import type { ProfileDTO } from "@/types";

/**
 * Shown only when no profile exists in the database yet.
 * Everything here is a placeholder — edit it in /admin/profile.
 */
export const PLACEHOLDER_PROFILE: ProfileDTO = {
  id: "placeholder",
  name: "Your Name",
  designation: "[Your designation — e.g. Full-stack Engineer]",
  headline: "[One sentence on what you build and for whom. Edit in Admin → Profile.]",
  intro: "[A short introduction. Edit in Admin → Profile.]",
  availability: "available",
  availabilityNote: "[Availability note]",
  location: "Kathmandu, Nepal",
  timezone: "Asia/Kathmandu",
  email: "",
  currentFocus: "",
  avatar: null,
  aboutPreview: "",
  about: { introduction: "", background: "", philosophy: "", journey: "", interests: "", personal: "" },
  principles: [],
  socials: [],
  resumeUrl: "",
  seo: { title: "", description: "", ogImage: "", keywords: [] },
  updatedAt: new Date(0).toISOString(),
};
