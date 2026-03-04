import { TmdbClient } from "../dist/index.js";

const client = new TmdbClient(
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NDEyZmIzMjM0NDIzZGU3ZGIyM2VkZTJjNzQ5OTViMSIsIm5iZiI6MTczOTM5MzQ4MC45MDMsInN1YiI6IjY3YWQwOWM4NzI0MWVlZjQ4NjlmM2FkOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.1iOE_qOHUZamstOPHxrEuLws3V3a_SbFviDwRlX4gH4",
  "en-US"
);

client.fetchMovieDetails(-33);
