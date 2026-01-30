import "dotenv/config";
import { NotFoundError, UpstreamError } from "../errors.ts";
import type { SearchObj } from "../types.ts";

const omdbUrl = 'http://www.omdbapi.com/';
const apiKey = process.env.OMDB_API_KEY;

export const getMovieById = async (id: string) => {
    if (!apiKey) throw new UpstreamError('Invalid API KEY');

    const url = new URL(omdbUrl);
    url.searchParams.set('apikey', apiKey);
    url.searchParams.set('i', id);
    let res: Response;

    try {
        res = await fetch(url.toString());
    } catch (err) {
        throw new UpstreamError("Failed to reach OMDb");
    }

    if (!res.ok) throw new UpstreamError("Error:", { status: res.status });
    const data = (await res.json());
    if (!data.Response || data.Response === "False") {
        throw new NotFoundError("Movie Not Found");
    }

    return data;
}

export const getMovieBySearch = async (search: SearchObj) => {
    if (!apiKey) throw new UpstreamError('Invalid API KEY');

    const url = new URL(omdbUrl);
    url.searchParams.set('apikey', apiKey);
    url.searchParams.set('s', search.s);
    if (search.page) url.searchParams.set('page', search.page.toString());
    if (search.type) url.searchParams.set('type', search.type);
    if (search.y) url.searchParams.set('y', search.y.toString());

    let res: Response;
    try {
        res = await fetch(url.toString());
    } catch (err) {
        throw new UpstreamError("Failed to reach OMDb");
    }

    if (!res.ok) throw new UpstreamError("Error:", { status: res.status });
    const data = (await res.json());
    if (!data.Response || data.Response === "False") {
        throw new NotFoundError("Movie Not Found");
    }

    return data;
}

export const getOmdbMetadataByImdbId = async (imdbId: string) => {
    if (!apiKey) throw new UpstreamError('Invalid API KEY');
    const url = new URL(omdbUrl);
    url.searchParams.set('apikey', apiKey);
    url.searchParams.set("i", imdbId);

    let res: Response;

    try {
        res = await fetch(url.toString());
    } catch (err) {
        throw new UpstreamError("Failed to reach OMDb");
    }

    if (!res.ok) throw new UpstreamError("Error:", { status: res.status });
    const data = (await res.json());
    if (!data.Response || data.Response === "False") {
        throw new NotFoundError("Movie Not Found");
    }

    return {
        title: data.Title,
        year: data.Year,
        poster: data.Poster,
        type: data.Type,
        plot: data.Plot,
        director: data.Director,
        imdbRating: data.imdbRating,
        genre: data.Genre,
    };
}