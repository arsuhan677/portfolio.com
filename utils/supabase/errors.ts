type ErrorWithCause = Error & { cause?: unknown };

const NETWORK_ERROR_PATTERN =
  /fetch failed|ENOTFOUND|EAI_AGAIN|ECONNREFUSED|ETIMEDOUT|getaddrinfo/i;

function normalizeError(error: unknown): ErrorWithCause {
  if (error instanceof Error) {
    return error as ErrorWithCause;
  }

  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    const err = new Error(
      typeof message === "string" ? message : String(error)
    ) as ErrorWithCause;

    if ("cause" in error) {
      err.cause = (error as { cause?: unknown }).cause;
    }

    return err;
  }

  return new Error(String(error)) as ErrorWithCause;
}

export function getSupabaseErrorMessage(
  error: unknown,
  action: string
): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const err = normalizeError(error);

  if (!url) {
    console.error(`[projects] ${action} failed: Supabase URL is not configured`, {
      stack: err.stack,
    });
    return "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment, then restart the dev server.";
  }

  if (NETWORK_ERROR_PATTERN.test(err.message)) {
    const causeValue = (err as ErrorWithCause).cause;

    console.error(`[projects] ${action} request failed`, {
      url,
      cause: causeValue && typeof causeValue === "object" ? causeValue : undefined,
      causeMessage:
        causeValue instanceof Error
          ? causeValue.message
          : causeValue === undefined
            ? "not propagated by Supabase"
            : String(causeValue),
      error:
        error && typeof error === "object" && !(error instanceof Error)
          ? error
          : undefined,
      stack: err.stack,
    });
    return "Couldn't reach the database service. Check your connection and Supabase project settings, then try again.";
  }

  return err.message || `Failed to ${action}.`;
}