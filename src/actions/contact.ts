"use server";

import { connectDB } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp, getUserAgent, hashIp } from "@/lib/request";
import { toActionError, type ActionState } from "@/lib/errors";
import { contactSchema } from "@/lib/validations/contact";
import { echo, fieldErrors, str } from "@/lib/validations/helpers";
import { ContactMessage } from "@/models/ContactMessage";

const MIN_FILL_MS = 3000; // humans take longer than this to write a message
const MAX_FORM_AGE_MS = 1000 * 60 * 60 * 6;

export async function submitContact(_prev: ActionState, formData: FormData): Promise<ActionState> {
  // 1. Honeypot — real users never see or fill this field.
  if (str(formData, "website")) return { ok: true, message: "Thanks — your message is on its way." };

  // 2. Timing — rejects instant bot submissions and replayed stale forms.
  const startedAt = Number(str(formData, "startedAt"));
  const age = Date.now() - startedAt;
  if (!startedAt || age < MIN_FILL_MS || age > MAX_FORM_AGE_MS) {
    return {
      ok: false,
      message: "That was a little quick. Please take a moment and send it again.",
      values: echo(formData),
    };
  }

  // 3. Validation
  const parsed = contactSchema.safeParse({
    name: str(formData, "name"),
    email: str(formData, "email"),
    subject: str(formData, "subject"),
    message: str(formData, "message"),
  });
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
      values: echo(formData),
    };
  }

  try {
    // 4. Rate limit: 5 messages per IP per hour.
    const ipHash = hashIp(await getClientIp());
    const limit = await rateLimit(`contact:${ipHash}`, 5, 60 * 60);
    if (!limit.allowed) {
      return {
        ok: false,
        message: "You've sent a few messages already. Please try again later, or email me directly.",
        values: echo(formData),
      };
    }

    await connectDB();
    await ContactMessage.create({ ...parsed.data, ipHash, userAgent: await getUserAgent() });
    return { ok: true, message: "Thanks — your message is on its way. I'll reply by email." };
  } catch (error) {
    return { ...toActionError(error), values: echo(formData) };
  }
}
