import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const contactMessageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    subject: { type: String, required: true, trim: true, maxlength: 150 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    read: { type: Boolean, default: false },
    ipHash: { type: String, default: "", select: false },
    userAgent: { type: String, default: "", maxlength: 400, select: false },
  },
  { timestamps: true },
);

contactMessageSchema.index({ read: 1, createdAt: -1 });

export type ContactMessageDoc = InferSchemaType<typeof contactMessageSchema>;
export const ContactMessage: Model<ContactMessageDoc> =
  models.ContactMessage ?? model<ContactMessageDoc>("ContactMessage", contactMessageSchema);
