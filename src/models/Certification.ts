import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const certificationSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 160 },
    issuer: { type: String, trim: true, maxlength: 160, default: "" },
    kind: { type: String, enum: ["certification", "achievement"], default: "certification" },
    date: { type: Date, default: null },
    credentialUrl: { type: String, trim: true, maxlength: 500, default: "" },
    description: { type: String, maxlength: 1000, default: "" },
  },
  { timestamps: true },
);

certificationSchema.index({ date: -1 });

export type CertificationDoc = InferSchemaType<typeof certificationSchema>;
export const Certification: Model<CertificationDoc> =
  models.Certification ?? model<CertificationDoc>("Certification", certificationSchema);
