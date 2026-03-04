export type TmdbCountriesConfiguration = {
  iso_3166_1: string;
  english_name: string;
  native_name: string;
}[];

export type TmdbLanguagesConfiguration = {
  iso_639_1: string;
  english_name: string;
  name: string;
}[];

export type TmdbMovieGenres = {
  id: number;
  name: string;
}[];
