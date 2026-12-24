import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { SLUG_REGEX } from "./shared";

const categorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    slug: { type: String, required: true, unique: true, lowercase: true, match: SLUG_REGEX, maxlength: 64 },
    description: { type: String, trim: true, maxlength: 300, default: "" },
  },
  { timestamps: true },
);

export type CategoryDoc = InferSchemaType<typeof categorySchema>;
export const Category: Model<CategoryDoc> = models.Category ?? model<CategoryDoc>("Category", categorySchema);
