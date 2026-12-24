import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { imageSchema, seoSchema, SLUG_REGEX } from "./shared";

const blogSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true, match: SLUG_REGEX, maxlength: 96 },
    excerpt: { type: String, required: true, trim: true, maxlength: 320 },
    content: { type: String, default: "", maxlength: 200000 },
    cover: { type: imageSchema, default: null },
    category: { type: Schema.Types.ObjectId, ref: "Category", default: null },
    tags: { type: [String], default: [] },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    featured: { type: Boolean, default: false },
    publishedAt: { type: Date, default: null },
    readingTime: { type: Number, default: 1 },
    seo: { type: seoSchema, default: () => ({}) },
  },
  { timestamps: true },
);

blogSchema.index({ status: 1, publishedAt: -1 });
blogSchema.index({ status: 1, category: 1, publishedAt: -1 });

export type BlogDoc = InferSchemaType<typeof blogSchema>;
export const Blog: Model<BlogDoc> = models.Blog ?? model<BlogDoc>("Blog", blogSchema);
