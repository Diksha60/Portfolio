import { Schema } from "mongoose";

export const imageSchema = new Schema(
  { url: { type: String, trim: true, maxlength: 1000 }, alt: { type: String, trim: true, maxlength: 300, default: "" } },
  { _id: false },
);

export const galleryImageSchema = new Schema(
  {
    url: { type: String, trim: true, required: true, maxlength: 1000 },
    alt: { type: String, trim: true, maxlength: 300, default: "" },
    caption: { type: String, trim: true, maxlength: 300, default: "" },
  },
  { _id: false },
);

export const seoSchema = new Schema(
  {
    title: { type: String, trim: true, maxlength: 70, default: "" },
    description: { type: String, trim: true, maxlength: 170, default: "" },
    ogImage: { type: String, trim: true, maxlength: 1000, default: "" },
  },
  { _id: false },
);

export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
