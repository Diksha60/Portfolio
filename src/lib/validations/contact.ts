import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "That name is too long."),
  email: z.string().trim().toLowerCase().max(254).email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Add a short subject.").max(150, "Keep the subject under 150 characters."),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a bit more — at least 20 characters.")
    .max(5000, "Please keep it under 5,000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;
