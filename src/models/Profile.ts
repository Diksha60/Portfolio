import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { imageSchema } from "./shared";

const profileSchema = new Schema(
  {
    // Singleton document: there is only ever one profile.
    key: { type: String, default: "main", unique: true, immutable: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    designation: { type: String, trim: true, maxlength: 120, default: "" },
    headline: { type: String, trim: true, maxlength: 240, default: "" },
    intro: { type: String, trim: true, maxlength: 600, default: "" },
    availability: { type: String, enum: ["available", "limited", "unavailable"], default: "available" },
    availabilityNote: { type: String, trim: true, maxlength: 140, default: "" },
    location: { type: String, trim: true, maxlength: 120, default: "" },
    timezone: { type: String, trim: true, maxlength: 64, default: "Asia/Kathmandu" },
    email: { type: String, trim: true, lowercase: true, maxlength: 254, default: "" },
    currentFocus: { type: String, trim: true, maxlength: 200, default: "" },
    avatar: { type: imageSchema, default: null },
    aboutPreview: { type: String, trim: true, maxlength: 2000, default: "" },
    about: {
      introduction: { type: String, default: "", maxlength: 8000 },
      background: { type: String, default: "", maxlength: 8000 },
      philosophy: { type: String, default: "", maxlength: 8000 },
      journey: { type: String, default: "", maxlength: 8000 },
      interests: { type: String, default: "", maxlength: 8000 },
      personal: { type: String, default: "", maxlength: 8000 },
    },
    principles: {
      type: [new Schema({ title: { type: String, maxlength: 120 }, body: { type: String, maxlength: 600 } }, { _id: false })],
      default: [],
    },
    socials: {
      type: [new Schema({ label: { type: String, maxlength: 40 }, url: { type: String, maxlength: 500 } }, { _id: false })],
      default: [],
    },
    resumeUrl: { type: String, trim: true, maxlength: 1000, default: "" },
    seo: {
      type: new Schema(
        {
          title: { type: String, maxlength: 70, default: "" },
          description: { type: String, maxlength: 170, default: "" },
          ogImage: { type: String, maxlength: 1000, default: "" },
          keywords: { type: [String], default: [] },
        },
        { _id: false },
      ),
      default: () => ({}),
    },
  },
  { timestamps: true },
);

export type ProfileDoc = InferSchemaType<typeof profileSchema>;
export const Profile: Model<ProfileDoc> = models.Profile ?? model<ProfileDoc>("Profile", profileSchema);
