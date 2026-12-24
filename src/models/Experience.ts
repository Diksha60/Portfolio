import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const experienceSchema = new Schema(
  {
    company: { type: String, required: true, trim: true, maxlength: 120 },
    companyUrl: { type: String, trim: true, maxlength: 500, default: "" },
    role: { type: String, required: true, trim: true, maxlength: 120 },
    location: { type: String, trim: true, maxlength: 120, default: "" },
    employmentType: { type: String, trim: true, maxlength: 40, default: "Full-time" },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    current: { type: Boolean, default: false },
    summary: { type: String, maxlength: 2000, default: "" },
    responsibilities: { type: [String], default: [] },
    achievements: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

experienceSchema.index({ current: -1, startDate: -1 });

export type ExperienceDoc = InferSchemaType<typeof experienceSchema>;
export const Experience: Model<ExperienceDoc> =
  models.Experience ?? model<ExperienceDoc>("Experience", experienceSchema);
