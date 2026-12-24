import { z } from "zod";
import { imageField, optionalUrl, seoField, slugField } from "./helpers";

const shortList = z.array(z.string().trim().max(60)).max(40);
const bulletList = z.array(z.string().trim().max(600)).max(40);

export const profileSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(120),
  designation: z.string().trim().max(120),
  headline: z.string().trim().max(240),
  intro: z.string().trim().max(600),
  availability: z.enum(["available", "limited", "unavailable"]),
  availabilityNote: z.string().trim().max(140),
  location: z.string().trim().max(120),
  timezone: z
    .string()
    .trim()
    .max(64)
    .refine((tz) => {
      try {
        new Intl.DateTimeFormat("en", { timeZone: tz });
        return true;
      } catch {
        return false;
      }
    }, "Use an IANA timezone like Asia/Kathmandu."),
  email: z.union([z.literal(""), z.string().trim().toLowerCase().email("Enter a valid email.")]),
  currentFocus: z.string().trim().max(200),
  avatar: imageField,
  aboutPreview: z.string().trim().max(2000),
  about: z.object({
    introduction: z.string().max(8000),
    background: z.string().max(8000),
    philosophy: z.string().max(8000),
    journey: z.string().max(8000),
    interests: z.string().max(8000),
    personal: z.string().max(8000),
  }),
  principles: z
    .array(z.object({ title: z.string().trim().min(1).max(120), body: z.string().trim().max(600) }))
    .max(8),
  socials: z
    .array(
      z.object({
        label: z.string().trim().min(1, "Each social link needs a label.").max(40),
        url: z.string().trim().url("Each social link needs a full URL (https://…)."),
      }),
    )
    .max(12),
  resumeUrl: optionalUrl,
  seo: seoField.extend({ keywords: shortList }),
});

export const projectSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(140),
  slug: slugField,
  summary: z.string().trim().min(1, "A one-line summary is required.").max(300),
  category: z.string().trim().max(60),
  kind: z.enum(["website", "application", "library", "other"]),
  technologies: shortList,
  year: z.number().int().min(1990).max(2100).nullable(),
  thumbnail: imageField,
  heroImage: imageField,
  gallery: z
    .array(
      z.object({
        url: optionalUrl.refine((v) => v !== "", "Gallery image URL is required."),
        alt: z.string().trim().max(300),
        caption: z.string().trim().max(300),
      }),
    )
    .max(24),
  role: z.string().max(4000),
  overview: z.string().max(10000),
  problem: z.string().max(10000),
  solution: z.string().max(10000),
  features: bulletList,
  challenges: z.string().max(10000),
  results: z.string().max(10000),
  liveUrl: optionalUrl,
  repoUrl: optionalUrl,
  featured: z.boolean(),
  published: z.boolean(),
  order: z.number().int().min(-1000).max(1000),
  seo: seoField,
});

const dateString = z
  .string()
  .trim()
  .refine((v) => v === "" || !Number.isNaN(Date.parse(v)), "Enter a valid date.");

export const experienceSchema = z
  .object({
    company: z.string().trim().min(1, "Company is required.").max(120),
    companyUrl: optionalUrl,
    role: z.string().trim().min(1, "Role is required.").max(120),
    location: z.string().trim().max(120),
    employmentType: z.string().trim().max(40),
    startDate: dateString.refine((v) => v !== "", "Start date is required."),
    endDate: dateString,
    current: z.boolean(),
    summary: z.string().trim().max(2000),
    responsibilities: bulletList,
    achievements: bulletList,
    technologies: shortList,
    order: z.number().int().min(-1000).max(1000),
  })
  .refine((v) => v.current || v.endDate !== "", {
    path: ["endDate"],
    message: "Add an end date or mark this role as current.",
  })
  .refine((v) => v.current || v.endDate === "" || Date.parse(v.endDate) >= Date.parse(v.startDate), {
    path: ["endDate"],
    message: "End date must be after the start date.",
  });

export const postSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(160),
  slug: slugField,
  excerpt: z.string().trim().min(1, "An excerpt is required.").max(320),
  content: z.string().max(200000),
  cover: imageField,
  category: z.string().trim().max(24),
  tags: shortList,
  status: z.enum(["draft", "published"]),
  featured: z.boolean(),
  publishedAt: dateString,
  seo: seoField,
});

export const categorySchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(60),
  slug: slugField,
  description: z.string().trim().max(300),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(60),
  group: z.enum(["frontend", "backend", "database", "tools", "other"]),
  note: z.string().trim().max(60),
  order: z.number().int().min(-1000).max(1000),
});

export const educationSchema = z.object({
  institution: z.string().trim().min(1, "Institution is required.").max(160),
  qualification: z.string().trim().min(1, "Qualification is required.").max(160),
  field: z.string().trim().max(160),
  startYear: z.number().int().min(1950).max(2100).nullable(),
  endYear: z.number().int().min(1950).max(2100).nullable(),
  description: z.string().trim().max(2000),
  order: z.number().int().min(-1000).max(1000),
});

export const certificationSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(160),
  issuer: z.string().trim().max(160),
  kind: z.enum(["certification", "achievement"]),
  date: dateString,
  credentialUrl: optionalUrl,
  description: z.string().trim().max(1000),
});
