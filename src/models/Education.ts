import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const educationSchema = new Schema(
  {
    institution: { type: String, required: true, trim: true, maxlength: 160 },
    qualification: { type: String, required: true, trim: true, maxlength: 160 },
    field: { type: String, trim: true, maxlength: 160, default: "" },
    startYear: { type: Number, min: 1950, max: 2100, default: null },
    endYear: { type: Number, min: 1950, max: 2100, default: null },
    description: { type: String, maxlength: 2000, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export type EducationDoc = InferSchemaType<typeof educationSchema>;
export const Education: Model<EducationDoc> = models.Education ?? model<EducationDoc>("Education", educationSchema);
