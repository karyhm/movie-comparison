import type Koa from "koa";
import { imdbIdSchema, searchQuerySchema } from "../schemas/schemas.ts";
import {
    getMovieById,
    getMovieBySearch
} from "../services/searchService.ts";

export const searchMovies = async (ctx: Koa.Context) => {
    const query = searchQuerySchema.parse(ctx.query);
    ctx.body = await getMovieBySearch(query);
}
export const getMovieDetails = async (ctx: Koa.Context) => {
    const { imdbId } = ctx.params;
    const id = imdbIdSchema.parse(imdbId);
    ctx.body = await getMovieById(id);
};
