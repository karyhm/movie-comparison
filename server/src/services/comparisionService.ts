import "dotenv/config";
import { prisma } from "../../db/prisma.ts";
import { getMovieById } from "./searchService.ts";
import { ValidationError } from "../errors.ts";
import { promiseMap } from "../utils/promiseMap.ts";

export const postCompareMovies = async (moviesArray: string[]) => {
    const imdbIds = Array.from(new Set(moviesArray));
    if (imdbIds.length !== moviesArray.length) {
        throw new ValidationError("Duplicate IMDb IDs are not allowed");
    }
    const movies = await promiseMap(imdbIds, async (imdbId) => {
        const m = await getMovieById(imdbId);
        return {
            imdbId: m.imdbID,
            title: m.Title,
            year: m.Year,
            type: m.Type,
            poster: m.Poster,
            plot: m.Plot,
            director: m.Director,
            genre: m.Genre,
            runtime: m.Runtime,
            imdbRating: m.imdbRating,
            metascore: m.Metascore,
        };
    }, 5);

    const created = await prisma.comparison.create({
        data: {
            imdbIds,
            titles: movies.map((m) => m.title),
            movieCount: movies.length,
        },
    });

    return { movies, created };

}

export const getRecentComparisons = async () => {
    const comparisons = await prisma.comparison.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
    });

    return comparisons;
}
