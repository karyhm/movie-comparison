import { fetchJson } from "./http";
import type {
    SearchResponse,
    CompareResponse,
    WatchlistItemEnriched,
    RecentComparison,
    MovieDetails
} from "./types";

export function searchMovies(params: { s: string; type?: string; y?: string; page?: number }) {
    const qs = new URLSearchParams();
    qs.set("s", params.s);
    if (params.type) qs.set("type", params.type);
    if (params.y) qs.set("y", params.y);
    if (params.page) qs.set("page", String(params.page));
    return fetchJson<SearchResponse>(`/api/search?${qs.toString()}`);
}

export function compareMovies(imdbIds: string[]) {
    return fetchJson<CompareResponse>("/api/compare", {
        method: "POST",
        body: JSON.stringify(imdbIds),
    });
}

export function getWatchlist(params?: {
    filter?: string;
    watched?: boolean;
    sort?: string;
    order?: "asc" | "desc";
    type?: string;
}) {
    const qs = new URLSearchParams();
    if (params?.filter) qs.set("filter", params.filter);
    if (params?.type) qs.set("type", params.type);
    if (params?.watched !== undefined) qs.set("watched", String(params.watched));
    if (params?.sort) qs.set("sort", params.sort);
    if (params?.order) qs.set("order", params.order);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return fetchJson<WatchlistItemEnriched[]>(`/api/watchlist${suffix}`);
}

export function addToWatchlist(items: Array<{ imdbId: string; title: string; year?: string; type?: string; poster?: string; myRating?: number | null; watched?: boolean }>) {
    return fetchJson<any[]>("/api/watchlist", {
        method: "POST",
        body: JSON.stringify(items),
    });
}

export function patchWatchlist(imdbId: string, patch: { myRating?: number | null; watched?: boolean }) {
    return fetchJson<WatchlistItemEnriched>(`/api/watchlist/${imdbId}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
    });
}

export function deleteWatchlist(imdbId: string) {
    return fetchJson<void>(`/api/watchlist/${imdbId}`, { method: "DELETE" });
}

export function getRecentComparisons() {
    return fetchJson<RecentComparison[]>("/api/comparisons/recent");
}

export function getMovieDetails(imdbId: string) {
    return fetchJson<MovieDetails>(`/api/movie/${imdbId}`);
}
