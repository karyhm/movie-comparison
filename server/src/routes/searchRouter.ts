import Router from "@koa/router";
import {
    searchMovies,
    getMovieDetails
} from "../controllers/searchController.ts";

const router = new Router();

router.get("/search", searchMovies);
router.get("/movie/:imdbId", getMovieDetails);

export default router;
