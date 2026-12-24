import "server-only";
import { parseEnv, serverEnvSchema } from "./env.schema";

/** Validated server environment. Read this instead of `process.env`. */
export const env = parseEnv(serverEnvSchema);
