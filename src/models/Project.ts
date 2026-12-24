import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { galleryImageSchema, imageSchema, seoSchema, SLUG_REGEX } from "./shared";

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, match: SLUG_REGEX, maxlength: 96 },
    summary: { type: String, required: true, trim: true, maxlength: 300 },
    category: { type: String, trim: true, maxlength: 60, default: "" },
    kind: { type: String, enum: ["website", "application", "library", "other"], default: "website" },
    technologies: { type: [String], default: [] },
    year: { type: Number, min: 1990, max: 2100, default: null },
    thumbnail: { type: imageSchema, default: null },
    heroImage: { type: imageSchema, default: null },
    gallery: { type: [galleryImageSchema], default: [] },
    role: { type: String, maxlength: 4000, default: "" },
    overview: { type: String, maxlength: 10000, default: "" },
    problem: { type: String, maxlength: 10000, default: "" },
    solution: { type: String, maxlength: 10000, default: "" },
    features: { type: [String], default: [] },
    challenges: { type: String, maxlength: 10000, default: "" },
    results: { type: String, maxlength: 10000, default: "" },
    liveUrl: { type: String, trim: true, maxlength: 500, default: "" },
    repoUrl: { type: String, trim: true, maxlength: 500, default: "" },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    seo: { type: seoSchema, default: () => ({}) },
  },
  { timestamps: true },
);

projectSchema.index({ published: 1, featured: -1, order: 1, year: -1 });
projectSchema.index({ title: "text", summary: "text", technologies: "text" });

export type ProjectDoc = InferSchemaType<typeof projectSchema>;
export const Project: Model<ProjectDoc> = models.Project ?? model<ProjectDoc>("Project", projectSchema);
