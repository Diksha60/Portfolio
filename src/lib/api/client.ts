import axios from "axios";

/** Error thrown by every `api` call. `message` is safe to show to the user. */
export class ApiError extends Error {
  constructor(
    message: string,
    /** HTTP status, or undefined when no response arrived. */
    public readonly status?: number,
    /** The original error, kept for debugging. */
    cause?: unknown,
  ) {
    super(message, { cause });
    this.name = "ApiError";
  }
}

function toApiError(error: unknown): ApiError {
  if (!axios.isAxiosError<{ error?: unknown }>(error)) {
    return new ApiError("Something went wrong. Please try again.", undefined, error);
  }
  if (error.response) {
    const { status, data } = error.response;
    if (status === 401) return new ApiError("You need to sign in again.", status, error);
    const message = typeof data?.error === "string" ? data.error : "Request failed.";
    return new ApiError(message, status, error);
  }
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return new ApiError("The request timed out. Please try again.", undefined, error);
  }
  return new ApiError("Could not reach the server. Check your connection.", undefined, error);
}

/**
 * HTTP client for calling this app's own `/api` routes from the browser.
 * Server code reads data through `src/services`, and forms use `src/actions`.
 */
export const api = axios.create({ baseURL: "/api", timeout: 15_000 });

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toApiError(error)),
);
