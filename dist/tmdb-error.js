export class TmdbError extends Error {
    message;
    statusCode;
    tmdbStatusCode;
    constructor(message, statusCode, tmdbStatusCode) {
        super(message);
        this.message = message;
        this.statusCode = statusCode;
        this.tmdbStatusCode = tmdbStatusCode;
    }
    static from(error) {
        if (error instanceof TmdbError) {
            return error;
        }
        const tmdbError = new TmdbError("INTERNAL_SERVER_ERROR", 500, 11);
        return tmdbError;
    }
}
//# sourceMappingURL=tmdb-error.js.map