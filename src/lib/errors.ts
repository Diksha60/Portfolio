/** Shape returned by every server action so forms can render feedback uniformly. */
export type ActionState = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  /** Echoed values so uncontrolled forms can keep input after a failed submit. */
  values?: Record<string, string>;
  /** Optional id of a created document, for redirects. */
  id?: string;
};

export const initialActionState: ActionState = { ok: false };

export class AppError extends Error {
  constructor(
    message: string,
    public readonly status = 400,
  ) {
    super(message);
    this.name = "AppError";
  }
}

type MongoDupError = { code?: number; keyValue?: Record<string, unknown> };

/** Turns thrown errors into user-safe messages; never leaks internals. */
export function toActionError(error: unknown): ActionState {
  if (error instanceof AppError) return { ok: false, message: error.message };
  const dup = error as MongoDupError;
  if (dup?.code === 11000) {
    const field = Object.keys(dup.keyValue ?? {})[0] ?? "value";
    return {
      ok: false,
      message: `That ${field} is already in use.`,
      fieldErrors: { [field]: [`This ${field} is already taken.`] },
    };
  }
  console.error("[action error]", error);
  return { ok: false, message: "Something went wrong. Please try again." };
}
