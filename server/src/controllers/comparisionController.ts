import type Koa from "koa";
import { comparisionArraySchema } from "../schemas/schemas.ts";
import {
    postCompareMovies,
    getRecentComparisons
} from "../services/comparisionService.ts";

export const compareMovies = async (ctx: Koa.Context) => {
    const { body } = ctx.request;
    const moviesArray = comparisionArraySchema.parse(body);
    ctx.body = await postCompareMovies(moviesArray);
};

export const recentComparisons = async (ctx: Koa.Context) => {
    ctx.body = await getRecentComparisons();
};

