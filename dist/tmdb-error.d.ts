import type { TmdbErrorMessage } from "./types/tmdb-error-types.js";
export declare class TmdbError extends Error {
    message: TmdbErrorMessage;
    statusCode: number;
    tmdbStatusCode: number;
    constructor(message: TmdbErrorMessage, statusCode: number, tmdbStatusCode: number);
    static from(error: unknown): TmdbError;
}
//# sourceMappingURL=tmdb-error.d.ts.map