export interface TmdbCollection {
    id: number;
    name: string;
    original_language: string;
    original_name: string;
    overview: string;
    poster_path: string;
    backdrop_path: string | null;
    parts: TmdbCollectionPart[];
}
export interface TmdbCollectionPart {
    adult: boolean;
    backdrop_path: string;
    id: number;
    title: string;
    original_title: string;
    overview: string;
    poster_path: string;
    media_type: string;
    original_language: string;
    genre_ids: number[];
    popularity: number;
    release_date: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
}
//# sourceMappingURL=movie-collection-types.d.ts.map