import { TmdbError } from "./tmdb-error.js";
import type { TmdbCountriesConfiguration, TmdbLanguagesConfiguration, TmdbMovieGenres } from "./types/configuration-types.js";
import type { TmdbCollection } from "./types/movie-collection-types.js";
import type { TmdbMovieDetails } from "./types/movie-details-types.js";
import type { TmdbMovieSearch } from "./types/movie-search-types.js";
export type TmdbResponse<T> = {
    success: true;
    data: T;
} | {
    success: false;
    error: TmdbError;
};
export declare class TmdbClient {
    private apiKey;
    private language;
    private baseUrl;
    constructor(apiKey: string, language: string);
    testApiKey(): Promise<boolean>;
    fetchMovieDetails(movieId: number): Promise<TmdbResponse<TmdbMovieDetails>>;
    fetchCollection(collectionId: number): Promise<TmdbResponse<TmdbCollection>>;
    fetchRecommendations(movieId: number, page: number): Promise<TmdbResponse<TmdbMovieSearch>>;
    searchMovie(query: string, page: number): Promise<TmdbResponse<TmdbMovieSearch>>;
    fetchCountriesConfiguration(): Promise<TmdbResponse<TmdbCountriesConfiguration>>;
    fetchLanguagesConfiguration(): Promise<TmdbResponse<TmdbLanguagesConfiguration>>;
    fetchMovieGenres(): Promise<TmdbResponse<TmdbMovieGenres>>;
    private fetchFromTmdb;
    private validateResponse;
    get fetchOptions(): {
        method: string;
        headers: {
            accept: string;
            Authorization: string;
        };
    };
}
//# sourceMappingURL=tmdb-client.d.ts.map