/** Validates the environment at startup, so a bad deploy fails here and not on a visitor's request. */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./config/env");
  }
}
