/**
 * Environment variable rules. Free of `server-only` so the seed script can use
 * them too. App code should import the parsed `env` from `./env` instead.
 */
import { z } from "zod";

/** `.env` files express "not set" as `NAME=""`. */
const optionalString = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().optional(),
);

const mongoUri = z
  .string("is required")
  .regex(/^mongodb(\+srv)?:\/\//, "must start with mongodb:// or mongodb+srv://");

export const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  MONGODB_URI: mongoUri,
  AUTH_SECRET: z
    .string("is required")
    .min(32, "must be at least 32 characters (openssl rand -base64 48)"),
  NEXT_PUBLIC_SITE_URL: z.url({
    protocol: /^https?$/,
    error: "must be a full URL, e.g. https://yourname.com.np",
  }),
  BLOB_READ_WRITE_TOKEN: optionalString,
});

export const seedEnvSchema = z.object({
  MONGODB_URI: mongoUri,
  ADMIN_EMAIL: z.string("is required").trim().toLowerCase().pipe(z.email("must be a valid email")),
  ADMIN_PASSWORD: z.string("is required").min(12, "must be at least 12 characters"),
});

/** Parses `process.env`, reporting every problem at once. Never prints values. */
export function parseEnv<T extends z.ZodType>(schema: T): z.output<T> {
  const result = schema.safeParse(process.env);
  if (result.success) return result.data;

  const problems = result.error.issues.map(
    (issue) => `  - ${issue.path.join(".")}: ${issue.message}`,
  );
  throw new Error(
    `Invalid environment variables:\n${problems.join("\n")}\nSee .env.example for what each one does.`,
  );
}
