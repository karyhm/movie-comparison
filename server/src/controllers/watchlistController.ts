import type Koa from "koa";
import {
    imdbIdSchema,
    moviesArraySchema,
    updateMovieObjectSchema,
    watchlistFilterSchema
} from "../schemas/schemas.ts";
import {
    getWatchlistMovies,
    postMoviesToWatchlist,
    getSingleWatchlistMovie,
    patchWatchlistMovie,
    deleteFromWatchlist
} from "../services/watchlistService.ts";
import { getOmdbMetadataByImdbId } from "../services/searchService.ts";
import type { MovieObject } from "../types.ts";

export const addMoviesToWatchlist = async (ctx: Koa.Context) => {
    const { body } = ctx.request;
    const moviesArray = moviesArraySchema.parse(body);
    ctx.body = await postMoviesToWatchlist(moviesArray as MovieObject[]);
};

export const watchlistMovies = async (ctx: Koa.Context) => {
    const query = watchlistFilterSchema.parse(ctx.query);
    const filters = {
        sort: query.sort,
        order: query.order,
        filter: query.filter,
        watched: query.watched,
    };
    ctx.body = await getWatchlistMovies(filters);
};

export const singleWatchlistMovie = async (ctx: Koa.Context) => {
    const { imdbId } = ctx.params;
    const id = imdbIdSchema.parse(imdbId);
    const movie = await getSingleWatchlistMovie(id);
    const metadata = await getOmdbMetadataByImdbId(id);
    ctx.body = {
        id: movie.id,
        imdbId: movie.imdbId,
        myRating: movie.myRating,
        watched: movie.watched,
        dateAdded: movie.createdAt,
        ...metadata
    };
};

export const updateWatchlistMovie = async (ctx: Koa.Context) => {
    const { imdbId } = ctx.params;
    const { body } = ctx.request;
    const id = imdbIdSchema.parse(imdbId);
    const patch = updateMovieObjectSchema.parse(body);

    ctx.body = await patchWatchlistMovie({ imdbId: id, ...patch });
};

export const removeFromWatchlist = async (ctx: Koa.Context) => {
    const { imdbId } = ctx.params;
    const id = imdbIdSchema.parse(imdbId);

    await deleteFromWatchlist(id);
    ctx.status = 204;
    ctx.body = {};
};

