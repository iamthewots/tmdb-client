import { TmdbError } from "./tmdb-error.js";
export class TmdbClient {
    apiKey;
    language;
    baseUrl = "https://api.themoviedb.org/3";
    constructor(apiKey, language) {
        this.apiKey = apiKey;
        this.language = language;
    }
    async testApiKey() {
        const url = `${this.baseUrl}/authentication`;
        const response = await this.fetchFromTmdb(url);
        return response.success;
    }
    async fetchMovieDetails(movieId) {
        const url = `${this.baseUrl}/movie/${movieId}`;
        const response = await this.fetchFromTmdb(url);
        return response;
    }
    async fetchCollection(collectionId) {
        const url = `${this.baseUrl}/collection/${collectionId}`;
        const response = await this.fetchFromTmdb(url);
        return response;
    }
    async fetchRecommendations(movieId, page) {
        const url = `${this.baseUrl}/movie/${movieId}/recommendations`;
        const params = { page };
        const response = await this.fetchFromTmdb(url, params);
        return response;
    }
    async searchMovie(query, page) {
        const url = `${this.baseUrl}/search/movie`;
        const params = { query, page };
        const response = await this.fetchFromTmdb(url, params);
        return response;
    }
    async fetchCountriesConfiguration() {
        const url = `${this.baseUrl}/configuration/countries`;
        const response = await this.fetchFromTmdb(url);
        return response;
    }
    async fetchLanguagesConfiguration() {
        const url = `${this.baseUrl}/configuration/languages`;
        const response = await this.fetchFromTmdb(url);
        return response;
    }
    async fetchMovieGenres() {
        const url = `${this.baseUrl}/genre/movie/list`;
        const response = await this.fetchFromTmdb(url);
        return response;
    }
    async fetchFromTmdb(url, params) {
        const fullUrl = `${url}?${new URLSearchParams({
            language: this.language,
            ...(params ?? {}),
        })}`;
        try {
            const response = await fetch(fullUrl, this.fetchOptions);
            const json = (await response.json());
            this.validateResponse(response.status, json);
            return { success: true, data: json };
        }
        catch (error) {
            return { success: false, error: TmdbError.from(error) };
        }
    }
    validateResponse(statusCode, json) {
        if (statusCode === 200) {
            return;
        }
        switch (json.status_code) {
            case 5:
                throw new TmdbError("INVALID_SEARCH_PARAMS", 422, 5);
            case 6:
                throw new TmdbError("INVALID_MOVIE_ID", 400, 6);
            case 9:
                throw new TmdbError("API_DOWN", 503, 9);
            case 10:
                throw new TmdbError("API_ACCESS_SUSPENDED", 503, 10);
            case 11:
            default:
                throw new TmdbError("INTERNAL_SERVER_ERROR", 500, 11);
        }
    }
    get fetchOptions() {
        const fetchOptions = {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${this.apiKey}`,
            },
        };
        return fetchOptions;
    }
}
//# sourceMappingURL=tmdb-client.js.map