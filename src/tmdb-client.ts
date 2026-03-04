import { TmdbError } from "./tmdb-error.js";
import type {
  TmdbCountriesConfiguration,
  TmdbLanguagesConfiguration,
  TmdbMovieGenres,
} from "./types/configuration-types.js";
import type { TmdbCollection } from "./types/movie-collection-types.js";
import type { TmdbMovieDetails } from "./types/movie-details-types.js";
import type { TmdbMovieSearch } from "./types/movie-search-types.js";

export type TmdbResponse<T> =
  | { success: true; data: T }
  | { success: false; error: TmdbError };

export class TmdbClient {
  private baseUrl = "https://api.themoviedb.org/3";

  constructor(private apiKey: string, private language: string) {}

  async testApiKey() {
    const url = `${this.baseUrl}/authentication`;
    const response = await this.fetchFromTmdb(url);

    return response.success;
  }

  async fetchMovieDetails(movieId: number) {
    const url = `${this.baseUrl}/movie/${movieId}`;
    const response = await this.fetchFromTmdb<TmdbMovieDetails>(url);

    return response;
  }

  async fetchCollection(collectionId: number) {
    const url = `${this.baseUrl}/collection/${collectionId}`;
    const response = await this.fetchFromTmdb<TmdbCollection>(url);

    return response;
  }

  async fetchRecommendations(movieId: number, page: number) {
    const url = `${this.baseUrl}/movie/${movieId}/recommendations`;
    const params = { page };
    const response = await this.fetchFromTmdb<TmdbMovieSearch>(url, params);

    return response;
  }

  async searchMovie(query: string, page: number) {
    const url = `${this.baseUrl}/search/movie`;
    const params = { query, page };
    const response = await this.fetchFromTmdb<TmdbMovieSearch>(url, params);

    return response;
  }

  async fetchCountriesConfiguration() {
    const url = `${this.baseUrl}/configuration/countries`;
    const response = await this.fetchFromTmdb<TmdbCountriesConfiguration>(url);

    return response;
  }

  async fetchLanguagesConfiguration() {
    const url = `${this.baseUrl}/configuration/languages`;
    const response = await this.fetchFromTmdb<TmdbLanguagesConfiguration>(url);

    return response;
  }

  async fetchMovieGenres() {
    const url = `${this.baseUrl}/genre/movie/list`;
    const response = await this.fetchFromTmdb<TmdbMovieGenres>(url);

    return response;
  }

  private async fetchFromTmdb<T>(
    url: string,
    params?: any
  ): Promise<TmdbResponse<T>> {
    const fullUrl = `${url}?${new URLSearchParams({
      language: this.language,
      ...(params ?? {}),
    })}`;

    try {
      const response = await fetch(fullUrl, this.fetchOptions);
      const json = (await response.json()) as T;
      this.validateResponse(response.status, json);

      return { success: true, data: json };
    } catch (error) {
      return { success: false, error: TmdbError.from(error) };
    }
  }

  private validateResponse(statusCode: number, json: any) {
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
