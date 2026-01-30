import "dotenv/config";
import type { PrismaClient } from "@prisma/client";
import { prisma } from "../../db/prisma.ts";
import type { MovieObject, MovieObjMetadata, WatchlistFilters } from "../types.ts";
import { NotFoundError } from "../errors.ts";
import { getOmdbMetadataByImdbId } from "./searchService.ts";

export const postMoviesToWatchlist = async (moviesArray: MovieObject[]) => {
    const result = await prisma.$transaction(async (tx: PrismaClient) => {
        const results: MovieObject[] = [];
        for (const movie of moviesArray) {
            const existing = await tx.watchlistItem.findUnique({ where: { imdbId: movie.imdbId } });
            if (existing) continue;
            const item = await tx.watchlistItem.create({ data: movie });
            results.push(item);
        }
        return results;
    });

    return result
}

export const getWatchlistMovies = async (filters: WatchlistFilters) => {
    const { sort, watched, filter, order } = filters;
    const items: MovieObject[] = await prisma.watchlistItem.findMany({
        where: {
            ...(watched !== undefined ? { watched } : {}),
        },
    });

    const enrichedItems = await Promise.all(
        items.map(async (item) => {
            const metadata = await getOmdbMetadataByImdbId(item.imdbId);
            return { ...item, ...metadata };
        })
    );

    const filteredItems = enrichedItems.filter((item) => {
        if (filter && item.type !== filter) return false;
        return true;
    });

    return filteredItems;
}

export const getSingleWatchlistMovie = async (imdbId: string) => {
    const item = await prisma.watchlistItem.findUnique({ where: { imdbId } });

    if (!item) {
        throw new NotFoundError("Movie not found in watchlist");
    }

    return item;
}

export const patchWatchlistMovie = async (movie: MovieObject) => {
    const { imdbId, ...patch } = movie;
    const existing = await prisma.watchlistItem.findUnique({ where: { imdbId } });
    if (!existing) {
        throw new NotFoundError("Watchlist item not found");
    }

    const updated = await prisma.watchlistItem.update({
        where: { imdbId },
        data: {
            ...(patch.watched !== undefined ? { watched: patch.watched } : {}),
            ...(patch.myRating !== undefined ? { myRating: patch.myRating } : {}),
        },
    });

    return updated;
}

export const deleteFromWatchlist = async (imdbId: string) => {
    const existing = await prisma.watchlistItem.findUnique({ where: { imdbId } });
    if (!existing) {
        throw new NotFoundError("Watchlist item not found");
    }

    const item = await prisma.watchlistItem.delete({ where: { imdbId } });
    return item;
}
