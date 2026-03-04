import type { TmdbErrorMessage } from "./types/tmdb-error-types.js";

export class TmdbError extends Error {
  constructor(
    public message: TmdbErrorMessage,
    public statusCode: number,
    public tmdbStatusCode: number
  ) {
    super(message);
  }

  static from(error: unknown) {
    if (error instanceof TmdbError) {
      return error;
    }

    const tmdbError = new TmdbError("INTERNAL_SERVER_ERROR", 500, 11);

    return tmdbError;
  }
}
