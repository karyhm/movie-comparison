export type ErrorCode =
  | "VALIDATION_ERROR"
  | "NOT_FOUND"
  | "CONFLICT"
  | "UPSTREAM_ERROR"
  | "INTERNAL_ERROR";

export type SearchObj = {
  s: string;
  page?: number | undefined;
  type?: "movie" | "series" | "episode" | undefined;
  y?: number | undefined;
};

export type MovieObject = {
  imdbId: string;
  myRating?: number | null |undefined;
  watched?: boolean | undefined;
  dateAdded?: Date | undefined;
};

export type WatchlistFilters = {
  sort?: "dateAdded" | "title" | "year" | "rating" | "myRating" | undefined;
  order?: "asc" | "desc" | undefined;
  filter?: "movie" | "series" | "episode" | undefined;
  watched?: boolean | undefined;
};

export type MovieObjMetadata = {
  imdbId: string;
  myRating?: number | undefined;
  watched?: boolean | undefined;
  dateAdded?: Date | undefined;
  title: string;
  year: string;
  type: string;     
  rated?: string;
  runtime?: string;
  genre?: string;
  director?: string;
  plot?: string;
  poster?: string;
  imdbRating?: string;
}
