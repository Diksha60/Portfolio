import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const skillSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    group: { type: String, enum: ["frontend", "backend", "database", "tools", "other"], required: true },
    note: { type: String, trim: true, maxlength: 60, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

skillSchema.index({ group: 1, order: 1 });
skillSchema.index({ group: 1, name: 1 }, { unique: true });

export type SkillDoc = InferSchemaType<typeof skillSchema>;
export const Skill: Model<SkillDoc> = models.Skill ?? model<SkillDoc>("Skill", skillSchema);
