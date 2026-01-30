export type ApiError = {
  status: number;
  body?: any;
};

export type SearchResult = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
};

export type SearchItemOmdb = SearchResult;

export type SearchResponse = {
  totalResults: number;
  Search: SearchResult[];
};

export type CompareMovie = {
  imdbId: string;
  title: string;
  year: string;
  type: string;
  poster: string;
  plot?: string;
  director?: string;
  genre?: string;
  runtime?: string;
  imdbRating?: string;
  metascore?: string;
};

export type CompareResponse = {
  comparison: {
    id: number;
    createdAt: string;
    imdbIds: string[];
    titles?: string[];
    movieCount?: number;
  };
  movies: CompareMovie[];
};

export type WatchlistItemEnriched = {
  id: number;
  imdbId: string;
  myRating: number | null;
  watched: boolean;
  dateAdded: string;
  title: string;
  year?: string;
  poster?: string;
  type?: string;
  plot?: string;
  director?: string;
  imdbRating?: string;
  genre?: string;
};

export type RecentComparison = {
  id: number;
  imdbIds: string[];
  createdAt: string;
  titles: string[];
};

export type MovieRating = {
  Source: string;
  Value: string;
};

export type MovieDetails = {
  Title: string;
  Year?: string;
  Rated?: string;
  Released?: string;
  Runtime?: string;
  Genre?: string;
  Director?: string;
  Writer?: string;
  Actors?: string;
  Plot?: string;
  Language?: string;
  Country?: string;
  Awards?: string;
  Poster?: string;
  Ratings?: MovieRating[];
  imdbRating?: string;
  BoxOffice?: string;
  Type?: string;
  imdbID?: string;
};

export type WatchlistFilterValue = {
    type: "all" | "movie" | "series" | "episode";
    status: "all" | "watched" | "unwatched";
    priority: "all" | "high" | "medium" | "low";
    sort:
    | "dateAddedDesc"
    | "dateAddedAsc"
    | "titleAsc"
    | "titleDesc"
    | "yearDesc"
    | "yearAsc"
    | "ratingDesc"
    | "ratingAsc";
};